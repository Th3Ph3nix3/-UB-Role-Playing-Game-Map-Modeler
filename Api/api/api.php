<?php
/**
 * API REST Dynamique
 * Point d'entrée principal pour toutes les requêtes API
 */

// Headers pour permettre les requêtes cross-origin (CORS)
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Répondre aux requêtes OPTIONS (preflight CORS)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Inclusion des fichiers nécessaires
require_once 'config/Database.php';
require_once 'models/BaseModel.php';

/**
 * Configuration des tables disponibles dans l'API
 * Format: 'nom_route' => ['table' => 'nom_table', 'pk' => 'nom_cle_primaire']
 */
$TABLES_CONFIG = [
    'users' => ['table' => 'Users', 'pk' => 'id_user'],
    'contacts' => ['table' => 'Contacts', 'pk' => 'id_contact'],
    'games' => ['table' => 'Games', 'pk' => 'id_game'],
    'maps' => ['table' => 'Maps', 'pk' => 'id_map'],
    'characters' => ['table' => 'Characters', 'pk' => 'id_character'],
    'statistics' => ['table' => 'Statistics', 'pk' => 'id_stat'],
    'markers' => ['table' => 'Markers', 'pk' => 'id'],
    'categories' => ['table' => 'Category', 'pk' => 'id_category'],
    'player_lists' => ['table' => 'Player_Lists', 'pk' => 'id_list']
];

/**
 * Fonction pour envoyer une réponse JSON formatée
 * @param int $code Code HTTP
 * @param mixed $data Données à renvoyer
 * @param string $message Message optionnel
 */
function sendResponse($code, $data = null, $message = '')
{
    http_response_code($code);

    $response = ['status' => $code >= 200 && $code < 300 ? 'success' : 'error'];

    if (!empty($message)) {
        $response['message'] = $message;
    }

    if ($data !== null) {
        $response['data'] = $data;
    }

    echo json_encode($response, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    exit();
}

/**
 * Parser l'URI pour extraire la ressource et l'ID
 * Exemple: /api/users/5 => ['resource' => 'users', 'id' => 5]
 */
function parseURI()
{
    $uri = $_SERVER['REQUEST_URI'];

    // Enlever les paramètres de query string
    $uri = strtok($uri, '?');

    // Enlever /api/ du début
    $uri = preg_replace('#^/api/?#', '', $uri);

    // Diviser en segments
    $segments = array_filter(explode('/', $uri));
    $segments = array_values($segments);

    return [
        'resource' => $segments[0] ?? null,
        'id' => $segments[1] ?? null
    ];
}

/**
 * Récupérer les données du corps de la requête
 * Supporte JSON et form-urlencoded
 */
function getRequestData()
{
    $method = $_SERVER['REQUEST_METHOD'];

    if ($method === 'GET') {
        return $_GET;
    }

    if ($method === 'POST') {
        // Vérifier si c'est du JSON
        $content_type = $_SERVER['CONTENT_TYPE'] ?? '';
        if (strpos($content_type, 'application/json') !== false) {
            return json_decode(file_get_contents('php://input'), true) ?: [];
        }
        return $_POST;
    }

    if ($method === 'PUT' || $method === 'DELETE') {
        // Parser les données PUT/DELETE
        $content_type = $_SERVER['CONTENT_TYPE'] ?? '';
        if (strpos($content_type, 'application/json') !== false) {
            return json_decode(file_get_contents('php://input'), true) ?: [];
        }

        parse_str(file_get_contents('php://input'), $data);
        return $data;
    }

    return [];
}

// ========== TRAITEMENT PRINCIPAL ==========

try {
    // Connexion à la base de données
    $database = new Database();
    $db = $database->getConnection();

    if (!$db) {
        sendResponse(500, null, 'Impossible de se connecter à la base de données');
    }

    $parsed = parseURI();
    file_put_contents('debug_uri.log', $_SERVER['REQUEST_URI'] . "\n", FILE_APPEND);
    file_put_contents('debug_res.log', print_r($parsed, true) . "\n", FILE_APPEND);

    $resource = $parsed['resource'];
    $id = $parsed['id'];

    // Route spéciale /api/login
    if ($resource === 'login') {

        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            sendResponse(405, null, 'Méthode non autorisée');
        }

        $database = new Database();
        $db = $database->getConnection();
        if (!$db) {
            sendResponse(500, null, 'Impossible de se connecter à la base de données');
        }

        $data = getRequestData();
        $mail = $data['mail'] ?? null;
        $password = $data['password'] ?? null;

        if (!$mail || !$password) {
            sendResponse(400, null, 'Email ou mot de passe manquant');
        }

        $stmt = $db->prepare('SELECT * FROM Users WHERE mail = :mail LIMIT 1');
        $stmt->bindValue(':mail', $mail);
        $stmt->execute();
        $user = $stmt->fetch();

        if (!$user) {
            sendResponse(404, null, 'Utilisateur non trouvé');
        }

        if (password_verify($password, $user['password'])) {

            sendResponse(200, [
                'id_user' => $user['id_user'],
                'username' => $user['username']
            ], 'Connexion réussie');
        } else {
            sendResponse(401, null, 'Mot de passe incorrect');
        }
    }

    // seulement après ce bloc :
    if (!$resource || !isset($TABLES_CONFIG[$resource])) {
        sendResponse(404, null, 'Ressource non trouvée');
    }

    // Route spéciale: /api/games/recent?player_id=ID&limit=3
    if ($resource === 'games' && isset($_GET['recent'])) {
        if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
            sendResponse(405, null, 'Méthode non autorisée');
        }

        $playerId = isset($_GET['player_id']) ? (int) $_GET['player_id'] : 0;
        if ($playerId <= 0) {
            sendResponse(400, null, 'player_id manquant ou invalide');
        }

        $limit = isset($_GET['limit']) ? (int) $_GET['limit'] : 3;
        if ($limit <= 0) {
            $limit = 3;
        }

        $sql = "
        SELECT 
            g.id_game,
            g.game_name,
            pl.last_connection
        FROM Player_Lists pl
        JOIN Games g ON g.id_game = pl.id_game
        WHERE pl.id_player = :player_id
        ORDER BY pl.last_connection DESC
        LIMIT :limit
        ";

        try {
            $stmt = $db->prepare($sql);
            $stmt->bindValue(':player_id', $playerId, PDO::PARAM_INT);
            $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
            $stmt->execute();
            $rows = $stmt->fetchAll();

            sendResponse(200, $rows, 'Parties récentes récupérées avec succès');
        } catch (PDOException $e) {
            error_log("Erreur games/recent: " . $e->getMessage());
            sendResponse(500, null, 'Erreur lors de la récupération des parties récentes');
        }
    }

    // Route spéciale: /api/player_lists/join
    if ($resource === 'player_lists' && $id === 'join') {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            sendResponse(405, null, 'Méthode non autorisée');
        }

        $data = getRequestData();
        $idGame = isset($data['id_game']) ? (int) $data['id_game'] : 0;
        $idPlayer = isset($data['id_player']) ? (int) $data['id_player'] : 0;

        if ($idGame <= 0 || $idPlayer <= 0) {
            sendResponse(400, null, 'id_game ou id_player manquant');
        }

        // last_connection optionnel : si non fourni, NOW()
        $now = $data['last_connection'] ?? null;

        // UPSERT via ON DUPLICATE KEY UPDATE
        $sql = "
        INSERT INTO Player_Lists (id_game, id_player, last_connection)
        VALUES (:id_game, :id_player, :last_connection)
        ON DUPLICATE KEY UPDATE last_connection = :last_connection_update
    ";

        try {
            $stmt = $db->prepare($sql);
            $stmt->bindValue(':id_game', $idGame, PDO::PARAM_INT);
            $stmt->bindValue(':id_player', $idPlayer, PDO::PARAM_INT);

            if ($now) {
                $stmt->bindValue(':last_connection', $now);
                $stmt->bindValue(':last_connection_update', $now);
            } else {
                // Si tu préfères laisser MySQL gérer la date/heure
                $stmt->bindValue(':last_connection', date('Y-m-d H:i:s'));
                $stmt->bindValue(':last_connection_update', date('Y-m-d H:i:s'));
            }

            $stmt->execute();

            sendResponse(200, null, 'Participation enregistrée / mise à jour');
        } catch (PDOException $e) {
            error_log("Erreur player_lists/join: " . $e->getMessage());
            sendResponse(500, null, 'Erreur lors de la mise à jour de Player_Lists');
        }
    }

    // Route spéciale: /api/maps (GET liste avec id_game)
    if ($resource === 'maps' && !$id && $_SERVER['REQUEST_METHOD'] === 'GET') {
        $id_game = $_GET['id_game'] ?? null;
        if (!$id_game || !is_numeric($id_game)) {
            sendResponse(400, null, 'id_game requis');
        }

        try {
            $stmt = $db->prepare("
            SELECT id_map, map_name 
            FROM Maps 
            WHERE id_game = ? 
            ORDER BY id_map DESC
            LIMIT 10
        ");
            $stmt->execute([$id_game]);
            $maps = $stmt->fetchAll(PDO::FETCH_ASSOC);

            // Ajoute image_url pour React
            foreach ($maps as &$map) {
                $map['image_url'] = "/api/maps/image/{$map['id_map']}";
            }

            sendResponse(200, ['items' => $maps]);
        } catch (PDOException $e) {
            error_log("Erreur maps list: " . $e->getMessage());
            sendResponse(500, null, 'Erreur BDD');
        }
    }

    // Route spéciale: /api/maps/upload (POST multipart pour image)
    if ($resource === 'maps' && $id === 'upload') {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            sendResponse(405, null, 'Méthode non autorisée');
        }

        if (!isset($_FILES['image']) || $_FILES['image']['error'] !== UPLOAD_ERR_OK) {
            sendResponse(400, null, 'Fichier image manquant ou invalide');
        }

        $file = $_FILES['image'];
        $id_game = $_POST['id_game'] ?? null;
        $map_name = $_POST['map_name'] ?? pathinfo($file['name'], PATHINFO_FILENAME);

        if (!in_array($file['type'], ['image/jpeg', 'image/png', 'image/gif', 'image/webp'])) {
            sendResponse(400, null, 'Format non supporté (JPEG/PNG/GIF/WebP)');
        }

        try {
            $imageData = base64_encode(file_get_contents($file['tmp_name']));

            $stmt = $db->prepare("
            INSERT INTO Maps (map_name, image_data, image_type, id_game) 
            VALUES (?, ?, ?, ?)
        ");
            $stmt->execute([$map_name, $imageData, $file['type'], (int) $id_game]);
            $id_map = $db->lastInsertId();

            sendResponse(201, [
                'id_map' => $id_map,
                'image_url' => "/api/maps/image/$id_map"  // Relatif pour React
            ], 'Map uploadée avec succès');
        } catch (PDOException $e) {
            sendResponse(500, null, 'Erreur BDD: ' . $e->getMessage());
        }
    }

    // Route spéciale: /api/maps/image/{id} (GET pour servir l'image)
    if ($resource === 'maps' && $id === 'image' && isset($_GET['id'])) {
        if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
            sendResponse(405, null, 'Méthode non autorisée');
        }

        $id_map = (int) $_GET['id'];   // /api/maps/image?id=11
        if (!$id_map) {
            sendResponse(404, null, 'ID map invalide');
        }

        $stmt = $db->prepare("SELECT image_data, image_type FROM Maps WHERE id_map = ?");
        $stmt->execute([$id_map]);
        $map = $stmt->fetch();

        if (!$map || empty($map['image_data'])) {
            http_response_code(404);
            exit('Image non trouvée');
        }

        header('Content-Type: ' . $map['image_type']);
        echo base64_decode($map['image_data']);
        exit();
    }


    // Créer le modèle pour cette table
    $config = $TABLES_CONFIG[$resource];
    $model = new BaseModel($db, $config['table'], $config['pk']);

    // Récupérer la méthode HTTP
    $method = $_SERVER['REQUEST_METHOD'];

    // ========== ROUTAGE PAR MÉTHODE HTTP ==========

    switch ($method) {
        case 'GET':
            if ($id) {
                // GET /api/resource/123 - Récupérer un élément par ID
                $result = $model->getById($id);

                if ($result) {
                    sendResponse(200, $result, 'Élément récupéré avec succès');
                } else {
                    sendResponse(404, null, 'Élément non trouvé');
                }

            } else {
                // GET /api/resource?filter=value - Récupérer tous les éléments (avec filtres)
                $filters = $_GET;

                // Extraire les paramètres de pagination
                $limit = isset($filters['limit']) ? (int) $filters['limit'] : 100;
                $offset = isset($filters['offset']) ? (int) $filters['offset'] : 0;
                unset($filters['limit'], $filters['offset']);

                // Récupérer les données
                $results = $model->getAll($filters, $limit, $offset);
                $total = $model->count($filters);

                sendResponse(200, [
                    'items' => $results,
                    'total' => $total,
                    'limit' => $limit,
                    'offset' => $offset
                ], 'Éléments récupérés avec succès');
            }
            break;

        case 'POST':
            // POST /api/resource - Créer un nouvel élément
            $data = getRequestData();

            if (empty($data)) {
                sendResponse(400, null, 'Données manquantes');
            }

            // Hashage du mot de passe pour les utilisateurs
            if ($resource === 'users' && isset($data['password'])) {
                $data['password'] = password_hash($data['password'], PASSWORD_DEFAULT);
            }

            $new_id = $model->create($data);

            if ($new_id) {
                $new_item = $model->getById($new_id);
                sendResponse(201, $new_item, 'Élément créé avec succès');
            } else {
                sendResponse(500, null, 'Erreur lors de la création');
            }
            break;

        case 'PUT':
            // PUT /api/resource/123 - Mettre à jour un élément
            if (!$id) {
                sendResponse(400, null, 'ID manquant pour la mise à jour');
            }

            $data = getRequestData();

            if (empty($data)) {
                sendResponse(400, null, 'Données manquantes');
            }

            // Vérifier que l'élément existe
            $existing = $model->getById($id);
            if (!$existing) {
                sendResponse(404, null, 'Élément non trouvé');
            }

            // Hashage du mot de passe pour les utilisateurs
            if ($resource === 'users' && isset($data['password'])) {
                $data['password'] = password_hash($data['password'], PASSWORD_DEFAULT);
            }

            $success = $model->update($id, $data);

            if ($success) {
                $updated_item = $model->getById($id);
                sendResponse(200, $updated_item, 'Élément mis à jour avec succès');
            } else {
                sendResponse(500, null, 'Erreur lors de la mise à jour');
            }
            break;

        case 'DELETE':
            // DELETE /api/resource/123 - Supprimer un élément
            if (!$id) {
                sendResponse(400, null, 'ID manquant pour la suppression');
            }

            // Vérifier que l'élément existe
            $existing = $model->getById($id);
            if (!$existing) {
                sendResponse(404, null, 'Élément non trouvé');
            }

            $success = $model->delete($id);

            if ($success) {
                sendResponse(200, null, 'Élément supprimé avec succès');
            } else {
                sendResponse(500, null, 'Erreur lors de la suppression');
            }
            break;

        default:
            sendResponse(405, null, 'Méthode non autorisée');
    }

} catch (Exception $e) {
    error_log("Erreur API: " . $e->getMessage());
    sendResponse(500, null, 'Erreur interne du serveur');
}
?>