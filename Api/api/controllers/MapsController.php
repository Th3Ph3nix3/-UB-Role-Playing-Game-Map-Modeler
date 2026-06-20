<?php

require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../helpers/Validator.php';
require_once __DIR__ . '/../models/BaseModel.php';

/**
 * Contrôleur des cartes (maps)
 * Gère toutes les routes /api/maps
 *
 * GET    /api/maps?id_game=X      → liste des maps d'une partie
 * GET    /api/maps/{id}           → détail d'une map
 * GET    /api/maps/image?id=X     → servir le fichier image binaire
 * POST   /api/maps                → création (JSON)
 * POST   /api/maps/upload         → upload d'une image (multipart)
 * PUT    /api/maps/{id}           → mise à jour
 * DELETE /api/maps/{id}           → suppression
 */
class MapsController
{
    private PDO       $db;
    private BaseModel $model;

    // -- Schéma POST JSON ------------------------------------------------------
    private const SCHEMA_CREATE = [
        'map_name' => ['type' => 'string', 'required' => true,  'min' => 1, 'max' => 100],
        'id_game'  => ['type' => 'int',    'required' => true,  'min' => 1],
    ];

    // -- Schéma PUT ------------------------------------------------------------
    private const SCHEMA_UPDATE = [
        'map_name' => ['type' => 'string', 'required' => false, 'min' => 1, 'max' => 100],
        'id_game'  => ['type' => 'int',    'required' => false, 'min' => 1],
    ];

    public function __construct(PDO $db)
    {
        $this->db    = $db;
        $this->model = new BaseModel($db, 'Maps', 'id_map');
    }

    // -- GET /api/maps?id_game=X -----------------------------------------------
    public function index(array $params): void
    {
        $idGame = $params['id_game'] ?? null;

        if (!$idGame || !is_numeric($idGame)) {
            Response::badRequest('id_game requis et doit être numérique');
        }

        try {
            $stmt = $this->db->prepare("
                SELECT id_map, map_name
                FROM Maps
                WHERE id_game = ?
                ORDER BY id_map DESC
                LIMIT 10
            ");
            $stmt->execute([(int) $idGame]);
            $maps = $stmt->fetchAll(PDO::FETCH_ASSOC);

            foreach ($maps as &$map) {
                $map['image_url'] = $this->getBaseUrl() . "/maps/image/{$map['id_map']}";
            }

            Response::ok(['items' => $maps]);
        } catch (PDOException $e) {
            error_log('Erreur maps index: ' . $e->getMessage());
            Response::serverError('Erreur BDD');
        }
    }

    // -- GET /api/maps/{id} ----------------------------------------------------
    public function show(int $id): void
    {
        $item = $this->model->getById($id);

        if (!$item) {
            Response::notFound('Map non trouvée');
        }

        unset($item['image_data']);
        $item['image_url'] = $this->getBaseUrl() . "/api/maps/image/{$id}";

        Response::ok($item, 'Map récupérée avec succès');
    }

    // -- GET /api/maps/image?id=X ----------------------------------------------
    public function serveImage(int $idMap): void
    {
        header_remove('Content-Type');

        $stmt = $this->db->prepare('SELECT image_data, image_type FROM Maps WHERE id_map = ?');
        $stmt->execute([$idMap]);
        $map = $stmt->fetch();

        if (!$map || empty($map['image_data'])) {
            http_response_code(404);
            exit('Image non trouvée');
        }

        header('Content-Type: ' . $map['image_type']);
        echo base64_decode($map['image_data']);
        exit();
    }

    // -- POST /api/maps/upload (multipart/form-data) ---------------------------
    public function upload(): void
    {
        if (!isset($_FILES['image']) || $_FILES['image']['error'] !== UPLOAD_ERR_OK) {
            Response::badRequest('Fichier image manquant ou invalide');
        }

        $file    = $_FILES['image'];
        $idGame  = $_POST['id_game']  ?? null;
        $mapName = $_POST['map_name'] ?? pathinfo($file['name'], PATHINFO_FILENAME);

        if (!$idGame || !is_numeric($idGame)) {
            Response::badRequest('id_game requis et doit être numérique');
        }

        if (empty(trim($mapName))) {
            Response::badRequest('map_name ne peut pas être vide');
        }

        $allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        if (!in_array($file['type'], $allowed, true)) {
            Response::badRequest('Format non supporté (JPEG, PNG, GIF, WebP uniquement)');
        }

        try {
            $imageData = base64_encode(file_get_contents($file['tmp_name']));

            $stmt = $this->db->prepare("
                INSERT INTO Maps (map_name, image_data, image_type, id_game)
                VALUES (?, ?, ?, ?)
            ");
            $stmt->execute([$mapName, $imageData, $file['type'], (int) $idGame]);
            $idMap = $this->db->lastInsertId();

            Response::created([
                'id_map'    => $idMap,
                'image_url' => $this->getBaseUrl() . "/api/maps/image/$idMap",
            ], 'Map uploadée avec succès');
        } catch (PDOException $e) {
            error_log('Erreur maps upload: ' . $e->getMessage());
            Response::serverError('Erreur BDD : ' . $e->getMessage());
        }
    }

    // -- POST /api/maps (JSON) -------------------------------------------------
    public function store(array $data): void
    {
        $data = Validator::validate($data, self::SCHEMA_CREATE);

        $newId = $this->model->create($data);

        if (!$newId) {
            Response::serverError('Erreur lors de la création');
        }

        Response::created($this->model->getById($newId), 'Map créée avec succès');
    }

    // -- PUT /api/maps/{id} ----------------------------------------------------
    public function update(int $id, array $data): void
    {
        $data = Validator::validate($data, self::SCHEMA_UPDATE);

        if (empty($data)) {
            Response::badRequest('Aucun champ valide fourni pour la mise à jour');
        }

        if (!$this->model->getById($id)) {
            Response::notFound('Map non trouvée');
        }

        if (!$this->model->update($id, $data)) {
            Response::serverError('Erreur lors de la mise à jour');
        }

        Response::ok($this->model->getById($id), 'Map mise à jour avec succès');
    }

    // -- DELETE /api/maps/{id} -------------------------------------------------
    public function destroy(int $id): void
    {
        if (!$this->model->getById($id)) {
            Response::notFound('Map non trouvée');
        }

        if (!$this->model->delete($id)) {
            Response::serverError('Erreur lors de la suppression');
        }

        Response::ok(null, 'Map supprimée avec succès');
    }

    // Build absolute base URL from the current request (scheme + host + script dir)
    private function getBaseUrl(): string
    {
        $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ||
                 (isset($_SERVER['SERVER_PORT']) && (int)$_SERVER['SERVER_PORT'] === 443);
        $scheme = $https ? 'https' : 'http';
        $host = $_SERVER['HTTP_HOST'] ?? ($_SERVER['SERVER_NAME'] ?? 'localhost');
        $script = $_SERVER['SCRIPT_NAME'] ?? '';
        $dir = rtrim(dirname($script), '/\\');
        // if the API is mounted at the document root, $dir may be '/' — remove trailing slash
        if ($dir === '/') $dir = '';
        return $scheme . '://' . $host . $dir;
    }
}