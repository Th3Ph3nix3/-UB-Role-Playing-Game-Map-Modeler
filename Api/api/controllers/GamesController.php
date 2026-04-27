<?php

require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../models/BaseModel.php';

/**
 * Contrôleur des parties (games)
 * Gère toutes les routes /api/games
 *
 * GET  /api/games                          → liste
 * GET  /api/games/{id}                     → détail
 * GET  /api/games?recent&player_id=X&limit=N → parties récentes d'un joueur
 * POST /api/games                          → création
 * PUT  /api/games/{id}                     → mise à jour
 * DELETE /api/games/{id}                   → suppression
 */
class GamesController
{
    private PDO       $db;
    private BaseModel $model;

    public function __construct(PDO $db)
    {
        $this->db    = $db;
        $this->model = new BaseModel($db, 'Games', 'id_game');
    }

    // -- GET /api/games?recent&player_id=X&limit=N ----------------------------
    public function recent(array $params): void
    {
        $playerId = isset($params['player_id']) ? (int) $params['player_id'] : 0;

        if ($playerId <= 0) {
            Response::badRequest('player_id manquant ou invalide');
        }

        $limit = isset($params['limit']) ? max(1, (int) $params['limit']) : 3;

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
            $stmt = $this->db->prepare($sql);
            $stmt->bindValue(':player_id', $playerId, PDO::PARAM_INT);
            $stmt->bindValue(':limit',     $limit,    PDO::PARAM_INT);
            $stmt->execute();

            Response::ok($stmt->fetchAll(), 'Parties récentes récupérées avec succès');
        } catch (PDOException $e) {
            error_log('Erreur games/recent: ' . $e->getMessage());
            Response::serverError('Erreur lors de la récupération des parties récentes');
        }
    }

    // -- GET /api/games --------------------------------------------------------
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

    // -- GET /api/games/{id} ---------------------------------------------------
    public function show(int $id): void
    {
        $item = $this->model->getById($id);

        if (!$item) {
            Response::notFound('Partie non trouvée');
        }

        Response::ok($item, 'Partie récupérée avec succès');
    }

    // -- POST /api/games -------------------------------------------------------
    public function store(array $data): void
    {
        if (empty($data)) {
            Response::badRequest('Données manquantes');
        }

        $newId = $this->model->create($data);

        if (!$newId) {
            Response::serverError('Erreur lors de la création');
        }

        Response::created($this->model->getById($newId), 'Partie créée avec succès');
    }

    // -- PUT /api/games/{id} ---------------------------------------------------
    public function update(int $id, array $data): void
    {
        if (empty($data)) {
            Response::badRequest('Données manquantes');
        }

        if (!$this->model->getById($id)) {
            Response::notFound('Partie non trouvée');
        }

        if (!$this->model->update($id, $data)) {
            Response::serverError('Erreur lors de la mise à jour');
        }

        Response::ok($this->model->getById($id), 'Partie mise à jour avec succès');
    }

    // -- DELETE /api/games/{id} ------------------------------------------------
    public function destroy(int $id): void
    {
        if (!$this->model->getById($id)) {
            Response::notFound('Partie non trouvée');
        }

        if (!$this->model->delete($id)) {
            Response::serverError('Erreur lors de la suppression');
        }

        Response::ok(null, 'Partie supprimée avec succès');
    }
}