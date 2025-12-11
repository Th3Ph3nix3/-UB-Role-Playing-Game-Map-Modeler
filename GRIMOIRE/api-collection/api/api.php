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
    'markers' => ['table' => 'Markers', 'pk' => 'id_marker'],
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
        file_put_contents('login.log', "login hit\n", FILE_APPEND);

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

            $displayName = $user['username'];
            $mail = $user['mail'];
            $id_user = $user['id_user'];

            $cookieValue = $displayName . '|' . $mail . '|' . $id_user;

            setcookie(
                "user_info",
                $cookieValue,
                [
                    "expires" => time() + 7 * 24 * 60 * 60, // 7 jours
                    "path" => "/",
                    "domain" => "",        // adapte si besoin
                    "secure" => false,     // true si HTTPS
                    "httponly" => false,     // <-- lisible par JS (PAS httpOnly)
                    "samesite" => "Lax",
                ]
            );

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
                // FIXME: Voir pour comparer le mot de passe envoyé avec le mot de passe hashé existant lors d'une connexion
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