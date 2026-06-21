<?php

require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../helpers/Cipher.php';
require_once __DIR__ . '/../helpers/Validator.php';
require_once __DIR__ . '/../models/BaseModel.php';

/**
 * Contrôleur des parties (games)
 * Gère toutes les routes /api/games
 *
 * GET    /api/games                             → liste (password déchiffré)
 * GET    /api/games/{id}                        → détail (password déchiffré)
 * GET    /api/games?recent&player_id=X&limit=N  → parties récentes d'un joueur
 * POST   /api/games                             → création (password chiffré AES-256-CBC)
 * PUT    /api/games/{id}                        → mise à jour (rechiffrement si password fourni)
 * DELETE /api/games/{id}                        → suppression
 */
class GamesController
{
    private PDO       $db;
    private BaseModel $model;

    // -- Schéma POST -----------------------------------------------------------
    private const SCHEMA_CREATE = [
        'id_mj'     => ['type' => 'in', 'required' => true,  'min' => 1],
        'game_name' => ['type' => 'string', 'required' => true,  'min' => 1, 'max' => 100],
        'password'  => ['type' => 'string', 'required' => false, 'min' => 1, 'max' => 255],
    ];

    // -- Schéma PUT ------------------------------------------------------------
    private const SCHEMA_UPDATE = [
        'game_name' => ['type' => 'string', 'required' => false, 'min' => 1, 'max' => 100],
        'password'  => ['type' => 'string', 'required' => false, 'min' => 1, 'max' => 255],
    ];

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
            SELECT g.id_game, g.game_name, pl.last_connection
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

        $items = array_map([$this, 'decryptPassword'], $this->model->getAll($filters, $limit, $offset));

        Response::ok([
            'items'  => $items,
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

        Response::ok($this->decryptPassword($item), 'Partie récupérée avec succès');
    }

    // -- POST /api/games -------------------------------------------------------
    public function store(array $data): void
    {
        $data = Validator::validate($data, self::SCHEMA_CREATE);

        if (!empty($data['password'])) {
            $data['password'] = Cipher::encrypt($data['password']);
        }

        $newId = $this->model->create($data);

        if (!$newId) {
            Response::serverError('Erreur lors de la création');
        }

        Response::created(
            $this->decryptPassword($this->model->getById($newId)),
            'Partie créée avec succès'
        );
    }

    // -- PUT /api/games/{id} ---------------------------------------------------
    public function update(int $id, array $data): void
    {
        $data = Validator::validate($data, self::SCHEMA_UPDATE);

        if (empty($data)) {
            Response::badRequest('Aucun champ valide fourni pour la mise à jour');
        }

        if (!$this->model->getById($id)) {
            Response::notFound('Partie non trouvée');
        }

        if (!empty($data['password'])) {
            $data['password'] = Cipher::encrypt($data['password']);
        }

        if (!$this->model->update($id, $data)) {
            Response::serverError('Erreur lors de la mise à jour');
        }

        Response::ok(
            $this->decryptPassword($this->model->getById($id)),
            'Partie mise à jour avec succès'
        );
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

    // -- Utilitaire : déchiffrer le mot de passe dans une réponse -------------
    private function decryptPassword(array $game): array
    {
        if (!empty($game['password']) && Cipher::isEncrypted($game['password'])) {
            try {
                $game['password'] = Cipher::decrypt($game['password']);
            } catch (RuntimeException) {
                $game['password'] = null;
            }
        }

        return $game;
    }
}