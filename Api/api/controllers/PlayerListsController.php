<?php

require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../models/BaseModel.php';

/**
 * Contrôleur des listes de joueurs
 * Gère toutes les routes /api/player_lists
 *
 * GET    /api/player_lists          → liste
 * GET    /api/player_lists/{id}     → détail
 * POST   /api/player_lists          → création
 * POST   /api/player_lists/join     → rejoindre / mettre à jour la participation (UPSERT)
 * PUT    /api/player_lists/{id}     → mise à jour
 * DELETE /api/player_lists/{id}     → suppression
 */
class PlayerListsController
{
    private PDO       $db;
    private BaseModel $model;

    public function __construct(PDO $db)
    {
        $this->db    = $db;
        $this->model = new BaseModel($db, 'Player_Lists', 'id_list');
    }

    // -- POST /api/player_lists/join -------------------------------------------
    public function join(array $data): void
    {
        $idGame   = isset($data['id_game'])   ? (int) $data['id_game']   : 0;
        $idPlayer = isset($data['id_player']) ? (int) $data['id_player'] : 0;

        if ($idGame <= 0 || $idPlayer <= 0) {
            Response::badRequest('id_game ou id_player manquant ou invalide');
        }

        $lastConnection = $data['last_connection'] ?? date('Y-m-d H:i:s');

        $sql = "
            INSERT INTO Player_Lists (id_game, id_player, last_connection)
            VALUES (:id_game, :id_player, :last_connection)
            ON DUPLICATE KEY UPDATE last_connection = :last_connection_update
        ";

        try {
            $stmt = $this->db->prepare($sql);
            $stmt->bindValue(':id_game',               $idGame,         PDO::PARAM_INT);
            $stmt->bindValue(':id_player',             $idPlayer,       PDO::PARAM_INT);
            $stmt->bindValue(':last_connection',       $lastConnection);
            $stmt->bindValue(':last_connection_update', $lastConnection);
            $stmt->execute();

            Response::ok(null, 'Participation enregistrée / mise à jour');
        } catch (PDOException $e) {
            error_log('Erreur player_lists/join: ' . $e->getMessage());
            Response::serverError('Erreur lors de la mise à jour de Player_Lists');
        }
    }

    // -- GET /api/player_lists -------------------------------------------------
    public function index(array $params): void
    {
        $filters = $params;
        $limit   = isset($filters['limit'])  ? (int) $filters['limit']  : 100;
        $offset  = isset($filters['offset']) ? (int) $filters['offset'] : 0;
        unset($filters['limit'], $filters['offset']);

        Response::ok([
            'items'  => $this->model->getAll($filters, $limit, $offset),
            'total'  => $this->model->count($filters),
            'limit'  => $limit,
            'offset' => $offset,
        ], 'Éléments récupérés avec succès');
    }

    // -- GET /api/player_lists/{id} --------------------------------------------
    public function show(int $id): void
    {
        $item = $this->model->getById($id);

        if (!$item) {
            Response::notFound('Entrée non trouvée');
        }

        Response::ok($item, 'Entrée récupérée avec succès');
    }

    // -- POST /api/player_lists ------------------------------------------------
    public function store(array $data): void
    {
        if (empty($data)) {
            Response::badRequest('Données manquantes');
        }

        $newId = $this->model->create($data);

        if (!$newId) {
            Response::serverError('Erreur lors de la création');
        }

        Response::created($this->model->getById($newId), 'Entrée créée avec succès');
    }

    // -- PUT /api/player_lists/{id} --------------------------------------------
    public function update(int $id, array $data): void
    {
        if (empty($data)) {
            Response::badRequest('Données manquantes');
        }

        if (!$this->model->getById($id)) {
            Response::notFound('Entrée non trouvée');
        }

        if (!$this->model->update($id, $data)) {
            Response::serverError('Erreur lors de la mise à jour');
        }

        Response::ok($this->model->getById($id), 'Entrée mise à jour avec succès');
    }

    // -- DELETE /api/player_lists/{id} -----------------------------------------
    public function destroy(int $id): void
    {
        if (!$this->model->getById($id)) {
            Response::notFound('Entrée non trouvée');
        }

        if (!$this->model->delete($id)) {
            Response::serverError('Erreur lors de la suppression');
        }

        Response::ok(null, 'Entrée supprimée avec succès');
    }
}