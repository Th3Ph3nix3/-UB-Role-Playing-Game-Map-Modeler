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
require_once __DIR__ . '/helpers/Validator.php';
require_once __DIR__ . '/config/Database.php';
require_once __DIR__ . '/models/BaseModel.php';
require_once __DIR__ . '/controllers/AuthController.php';
require_once __DIR__ . '/controllers/UsersController.php';
require_once __DIR__ . '/controllers/GamesController.php';
require_once __DIR__ . '/controllers/MapsController.php';
require_once __DIR__ . '/controllers/PlayerListsController.php';
require_once __DIR__ . '/controllers/GenericController.php';

/**
 * Ressources génériques : table SQL, clé primaire, libellé, schéma POST, schéma PUT.
 * Les champs 'required' => false dans le schéma PUT permettent les mises à jour partielles.
 */
const GENERIC_RESOURCES = [
    'contacts' => [
        'table' => 'Contacts',
        'pk' => 'id_contact',
        'label' => 'Contact',
        'schema_create' => [
            'nom' => ['type' => 'string', 'required' => true, 'min' => 1, 'max' => 100],
            'mail' => ['type' => 'email', 'required' => true],
            'message' => ['type' => 'string', 'required' => true, 'min' => 1, 'max' => 2000],
        ],
        'schema_update' => [
            'nom' => ['type' => 'string', 'required' => false, 'min' => 1, 'max' => 100],
            'mail' => ['type' => 'email', 'required' => false],
            'message' => ['type' => 'string', 'required' => false, 'min' => 1, 'max' => 2000],
        ],
    ],
    'characters' => [
        'table' => 'Characters',
        'pk' => 'id_character',
        'label' => 'Personnage',
        'schema_create' => [
            'id_map' => ['type' => 'int', 'required' => true, 'min' => 1],
            'id_user' => ['type' => 'int', 'required' => true, 'min' => 1],
            'name' => ['type' => 'string', 'required' => true, 'min' => 1, 'max' => 100],
            'coord_x' => ['type' => 'float', 'required' => false],
            'coord_y' => ['type' => 'float', 'required' => false],
            'descritpion' => ['type' => 'string', 'required' => false, 'max' => 2000],
        ],
        'schema_update' => [
            'id_map' => ['type' => 'int', 'required' => false, 'min' => 1],
            'id_user' => ['type' => 'int', 'required' => false, 'min' => 1],
            'name' => ['type' => 'string', 'required' => false, 'min' => 1, 'max' => 100],
            'coord_x' => ['type' => 'float', 'required' => false],
            'coord_y' => ['type' => 'float', 'required' => false],
            'descritpion' => ['type' => 'string', 'required' => false, 'max' => 2000],
        ],
    ],
    'statistics' => [
        'table' => 'Statistics',
        'pk' => 'id_stat',
        'label' => 'Statistique',
        'schema_create' => [
            'id_character' => ['type' => 'int', 'required' => true, 'min' => 1],
            'nom_stat' => ['type' => 'string', 'required' => true, 'min' => 1, 'max' => 100],
            'val_max' => ['type' => 'int', 'required' => false, 'min' => 0],
            'val_actuel' => ['type' => 'int', 'required' => false, 'min' => 0],
        ],
        'schema_update' => [
            'id_character' => ['type' => 'int', 'required' => false, 'min' => 1],
            'nom_stat' => ['type' => 'string', 'required' => false, 'min' => 1, 'max' => 100],
            'val_max' => ['type' => 'int', 'required' => false, 'min' => 0],
            'val_actuel' => ['type' => 'int', 'required' => false, 'min' => 0],
        ],
    ],
    'markers' => [
        'table' => 'Markers',
        'pk' => 'id_marker',
        'label' => 'Marqueur',
        'schema_create' => [
            'id_marker' => ['type' => 'string', 'required' => true, 'min' => 1, 'max' => 64],
            'id_map' => ['type' => 'int', 'required' => true, 'min' => 1],
            'title' => ['type' => 'string', 'required' => false, 'max' => 250],
            'subtitle' => ['type' => 'string', 'required' => false, 'max' => 250],
            'description' => ['type' => 'string', 'required' => false, 'max' => 250],
            'color' => ['type' => 'string', 'required' => true, 'min' => 1, 'max' => 50],
            'icon_id' => ['type' => 'string', 'required' => true, 'min' => 1, 'max' => 50],
            'coord_x' => ['type' => 'float', 'required' => true],
            'coord_y' => ['type' => 'float', 'required' => true],
        ],
        'schema_update' => [
            'title' => ['type' => 'string', 'required' => false, 'max' => 250],
            'subtitle' => ['type' => 'string', 'required' => false, 'max' => 250],
            'description' => ['type' => 'string', 'required' => false, 'max' => 250],
            'color' => ['type' => 'string', 'required' => false, 'max' => 50],
            'icon_id' => ['type' => 'string', 'required' => false, 'max' => 50],
            'coord_x' => ['type' => 'float', 'required' => false],
            'coord_y' => ['type' => 'float', 'required' => false],
        ],
    ],
    'categories' => [
        'table' => 'Category',
        'pk' => 'id_category',
        'label' => 'Catégorie',
        'schema_create' => [
            'category_name' => ['type' => 'string', 'required' => true, 'min' => 1, 'max' => 100],
        ],
        'schema_update' => [
            'category_name' => ['type' => 'string', 'required' => false, 'min' => 1, 'max' => 100],
        ],
    ],
];

// -- Helpers -------------------------------------------------------------------

/**
 * Parse l'URI et retourne resource + segment suivant (id ou action).
 * Exemple : /api/player_lists/join → ['resource' => 'player_lists', 'id' => 'join']
 */
function parseURI(): array
{
    $uri = strtok($_SERVER['REQUEST_URI'], '?');
    $uri = preg_replace('#^/api/?#', '', $uri);
    $segments = array_values(array_filter(explode('/', $uri)));

    return [
        'resource' => $segments[0] ?? null,
        'id' => $segments[1] ?? null,
        'subid' => $segments[2] ?? null,
    ];
}

/**
 * Retourne les données du corps de la requête (JSON ou form).
 */
function getRequestData(): array
{
    $method = $_SERVER['REQUEST_METHOD'];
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
    $db = (new Database())->getConnection();

    if (!$db) {
        Response::serverError('Impossible de se connecter à la base de données');
    }

    ['resource' => $resource, 'id' => $id, 'subid' => $subid] = parseURI();
    $method = $_SERVER['REQUEST_METHOD'];
    $data = getRequestData();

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
            $method === 'GET' && !$id => $ctrl->index($data),
            $method === 'GET' && !!$id => $ctrl->show((int) $id),
            $method === 'POST' => $ctrl->store($data),
            $method === 'PUT' && !!$id => $ctrl->update((int) $id, $data),
            $method === 'DELETE' && !!$id => $ctrl->destroy((int) $id),
            default => Response::methodNotAllowed(),
        };
    }

    // -- /api/games ------------------------------------------------------------
    if ($resource === 'games') {
        $ctrl = new GamesController($db);
        match (true) {
            $method === 'GET' && isset($_GET['recent']) => $ctrl->recent($data),
            $method === 'GET' && !$id => $ctrl->index($data),
            $method === 'GET' && !!$id => $ctrl->show((int) $id),
            $method === 'POST' => $ctrl->store($data),
            $method === 'PUT' && !!$id => $ctrl->update((int) $id, $data),
            $method === 'DELETE' && !!$id => $ctrl->destroy((int) $id),
            default => Response::methodNotAllowed(),
        };
    }

    // -- /api/maps -------------------------------------------------------------
    if ($resource === 'maps') {
        $ctrl = new MapsController($db);
        match (true) {
            $method === 'POST' && $id === 'upload' => $ctrl->upload(),
            $method === 'GET' && $id === 'image' && !!$subid => $ctrl->serveImage((int) $subid),
            $method === 'GET' && $id === 'image' => $ctrl->serveImage((int) ($_GET['id'] ?? 0)),
            $method === 'GET' && !$id => $ctrl->index($data),
            $method === 'GET' && !!$id => $ctrl->show((int) $id),
            $method === 'POST' => $ctrl->store($data),
            $method === 'PUT' && !!$id => $ctrl->update((int) $id, $data),
            $method === 'DELETE' && !!$id => $ctrl->destroy((int) $id),
            default => Response::methodNotAllowed(),
        };
    }

    // -- /api/player_lists -----------------------------------------------------
    if ($resource === 'player_lists') {
        $ctrl = new PlayerListsController($db);
        match (true) {
            $method === 'POST' && $id === 'join' => $ctrl->join($data),
            $method === 'GET' && !$id => $ctrl->index($data),
            $method === 'GET' && !!$id => $ctrl->show((int) $id),
            $method === 'POST' => $ctrl->store($data),
            $method === 'PUT' && !!$id => $ctrl->update((int) $id, $data),
            $method === 'DELETE' && !!$id => $ctrl->destroy((int) $id),
            default => Response::methodNotAllowed(),
        };
    }

    // -- Ressources génériques -------------------------------------------------
    if (isset(GENERIC_RESOURCES[$resource])) {
        $cfg = GENERIC_RESOURCES[$resource];
        $ctrl = new GenericController(
            $db,
            $cfg['table'],
            $cfg['pk'],
            $cfg['label'],
            $cfg['schema_create'] ?? [],
            $cfg['schema_update'] ?? []
        );
        match (true) {
            $method === 'GET' && !$id => $ctrl->index($data),
            $method === 'GET' && !!$id => $ctrl->show((int) $id),
            $method === 'POST' => $ctrl->store($data),
            $method === 'PUT' && !!$id => $ctrl->update((int) $id, $data),
            $method === 'DELETE' && !!$id => $ctrl->destroy((int) $id),
            default => Response::methodNotAllowed(),
        };
    }

    // -- Aucune route trouvée --------------------------------------------------
    Response::notFound('Ressource non trouvée');

} catch (Throwable $e) {
    error_log('Erreur API: ' . $e->getMessage());
    Response::serverError('Erreur interne du serveur');
}