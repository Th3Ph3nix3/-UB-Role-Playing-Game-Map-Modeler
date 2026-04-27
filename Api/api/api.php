<?php
/**
 * =========================================================
 *  Router principal — Point d'entrée de l'API
 * =========================================================
 *
 * Structure des URLs :
 *   /api/{resource}          → collection
 *   /api/{resource}/{id}     → élément unique
 *   /api/{resource}/{action} → action spéciale (join, upload, image…)
 */

// -- Headers CORS -------------------------------------------------------------
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// -- Autoload des classes ------------------------------------------------------
require_once __DIR__ . '/helpers/Response.php';
require_once __DIR__ . '/config/Database.php';
require_once __DIR__ . '/models/BaseModel.php';
require_once __DIR__ . '/controllers/AuthController.php';
require_once __DIR__ . '/controllers/UsersController.php';
require_once __DIR__ . '/controllers/GamesController.php';
require_once __DIR__ . '/controllers/MapsController.php';
require_once __DIR__ . '/controllers/PlayerListsController.php';
require_once __DIR__ . '/controllers/GenericController.php';

// -- Ressources génériques (table SQL, clé primaire, libellé) -----------------
const GENERIC_RESOURCES = [
    'contacts'   => ['table' => 'Contacts',    'pk' => 'id_contact',   'label' => 'Contact'],
    'characters' => ['table' => 'Characters',  'pk' => 'id_character', 'label' => 'Personnage'],
    'statistics' => ['table' => 'Statistics',  'pk' => 'id_stat',      'label' => 'Statistique'],
    'markers'    => ['table' => 'Markers',      'pk' => 'id',           'label' => 'Marqueur'],
    'categories' => ['table' => 'Category',    'pk' => 'id_category',  'label' => 'Catégorie'],
];

// -- Helpers -------------------------------------------------------------------

/**
 * Parse l'URI et retourne resource + segment suivant (id ou action).
 * Exemple : /api/player_lists/join → ['resource' => 'player_lists', 'id' => 'join']
 */
function parseURI(): array
{
    $uri = strtok($_SERVER['REQUEST_URI'], '?');        // supprime la query string
    $uri = preg_replace('#^/api/?#', '', $uri);        // supprime le préfixe /api/
    $segments = array_values(array_filter(explode('/', $uri)));

    return [
        'resource' => $segments[0] ?? null,
        'id'       => $segments[1] ?? null,
    ];
}

/**
 * Retourne les données du corps de la requête (JSON ou form).
 */
function getRequestData(): array
{
    $method      = $_SERVER['REQUEST_METHOD'];
    $contentType = $_SERVER['CONTENT_TYPE'] ?? '';

    if ($method === 'GET') {
        return $_GET;
    }

    $isJson = str_contains($contentType, 'application/json');

    if ($method === 'POST') {
        return $isJson
            ? (json_decode(file_get_contents('php://input'), true) ?: [])
            : $_POST;
    }

    if (in_array($method, ['PUT', 'DELETE'], true)) {
        if ($isJson) {
            return json_decode(file_get_contents('php://input'), true) ?: [];
        }
        parse_str(file_get_contents('php://input'), $data);
        return $data;
    }

    return [];
}

// -- Dispatch ------------------------------------------------------------------
try {
    // Connexion BDD
    $db = (new Database())->getConnection();

    if (!$db) {
        Response::serverError('Impossible de se connecter à la base de données');
    }

    ['resource' => $resource, 'id' => $id] = parseURI();
    $method = $_SERVER['REQUEST_METHOD'];
    $data   = getRequestData();

    // -- /api/login ------------------------------------------------------------
    if ($resource === 'login') {
        if ($method !== 'POST') {
            Response::methodNotAllowed();
        }
        (new AuthController($db))->login($data);
    }

    // -- /api/users ------------------------------------------------------------
    if ($resource === 'users') {
        $ctrl = new UsersController($db);

        match (true) {
            $method === 'GET'    && !$id  => $ctrl->index($data),
            $method === 'GET'    && !!$id => $ctrl->show((int) $id),
            $method === 'POST'            => $ctrl->store($data),
            $method === 'PUT'    && !!$id => $ctrl->update((int) $id, $data),
            $method === 'DELETE' && !!$id => $ctrl->destroy((int) $id),
            default                       => Response::methodNotAllowed(),
        };
    }

    // -- /api/games ------------------------------------------------------------
    if ($resource === 'games') {
        $ctrl = new GamesController($db);

        match (true) {
            // GET /api/games?recent&player_id=X
            $method === 'GET' && isset($_GET['recent']) => $ctrl->recent($data),
            $method === 'GET'    && !$id  => $ctrl->index($data),
            $method === 'GET'    && !!$id => $ctrl->show((int) $id),
            $method === 'POST'            => $ctrl->store($data),
            $method === 'PUT'    && !!$id => $ctrl->update((int) $id, $data),
            $method === 'DELETE' && !!$id => $ctrl->destroy((int) $id),
            default                       => Response::methodNotAllowed(),
        };
    }

    // -- /api/maps -------------------------------------------------------------
    if ($resource === 'maps') {
        $ctrl = new MapsController($db);

        match (true) {
            // POST /api/maps/upload
            $method === 'POST'   && $id === 'upload'  => $ctrl->upload(),
            // GET  /api/maps/image?id=X  (ou /api/maps/image/{id} via query param)
            $method === 'GET'    && $id === 'image'   => $ctrl->serveImage((int) ($_GET['id'] ?? 0)),
            // GET  /api/maps?id_game=X
            $method === 'GET'    && !$id              => $ctrl->index($data),
            $method === 'GET'    && !!$id             => $ctrl->show((int) $id),
            $method === 'POST'                        => $ctrl->store($data),
            $method === 'PUT'    && !!$id             => $ctrl->update((int) $id, $data),
            $method === 'DELETE' && !!$id             => $ctrl->destroy((int) $id),
            default                                   => Response::methodNotAllowed(),
        };
    }

    // -- /api/player_lists -----------------------------------------------------
    if ($resource === 'player_lists') {
        $ctrl = new PlayerListsController($db);

        match (true) {
            // POST /api/player_lists/join
            $method === 'POST'   && $id === 'join' => $ctrl->join($data),
            $method === 'GET'    && !$id           => $ctrl->index($data),
            $method === 'GET'    && !!$id          => $ctrl->show((int) $id),
            $method === 'POST'                     => $ctrl->store($data),
            $method === 'PUT'    && !!$id          => $ctrl->update((int) $id, $data),
            $method === 'DELETE' && !!$id          => $ctrl->destroy((int) $id),
            default                                => Response::methodNotAllowed(),
        };
    }

    // -- Ressources génériques -------------------------------------------------
    if (isset(GENERIC_RESOURCES[$resource])) {
        $cfg  = GENERIC_RESOURCES[$resource];
        $ctrl = new GenericController($db, $cfg['table'], $cfg['pk'], $cfg['label']);

        match (true) {
            $method === 'GET'    && !$id  => $ctrl->index($data),
            $method === 'GET'    && !!$id => $ctrl->show((int) $id),
            $method === 'POST'            => $ctrl->store($data),
            $method === 'PUT'    && !!$id => $ctrl->update((int) $id, $data),
            $method === 'DELETE' && !!$id => $ctrl->destroy((int) $id),
            default                       => Response::methodNotAllowed(),
        };
    }

    // -- Aucune route trouvée --------------------------------------------------
    Response::notFound('Ressource non trouvée');

} catch (Throwable $e) {
    error_log('Erreur API: ' . $e->getMessage());
    Response::serverError('Erreur interne du serveur');
}