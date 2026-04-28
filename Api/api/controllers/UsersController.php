<?php

require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../helpers/Validator.php';
require_once __DIR__ . '/../models/BaseModel.php';

/**
 * Contrôleur des utilisateurs
 * Gère toutes les routes /api/users
 *
 * GET    /api/users          → liste
 * GET    /api/users/{id}     → détail
 * POST   /api/users          → création  (hash du mot de passe)
 * PUT    /api/users/{id}     → mise à jour (hash du mot de passe si fourni)
 * DELETE /api/users/{id}     → suppression
 */
class UsersController
{
    private BaseModel $model;

    // -- Schéma POST (tous les champs obligatoires) ----------------------------
    private const SCHEMA_CREATE = [
        'mail'     => ['type' => 'email',  'required' => true,  'max' => 180],
        'username' => ['type' => 'string', 'required' => true,  'min' => 2, 'max' => 50],
        'password' => ['type' => 'string', 'required' => true,  'min' => 6, 'max' => 255],
    ];

    // -- Schéma PUT (tous les champs facultatifs, au moins un attendu) ---------
    private const SCHEMA_UPDATE = [
        'mail'     => ['type' => 'email',  'required' => false, 'max' => 180],
        'username' => ['type' => 'string', 'required' => false, 'min' => 2, 'max' => 50],
        'password' => ['type' => 'string', 'required' => false, 'min' => 6, 'max' => 255],
    ];

    public function __construct(PDO $db)
    {
        $this->model = new BaseModel($db, 'Users', 'id_user');
    }

    // -- GET /api/users --------------------------------------------------------
    public function index(array $params): void
    {
        $filters = $params;
        $limit   = isset($filters['limit'])  ? (int) $filters['limit']  : 100;
        $offset  = isset($filters['offset']) ? (int) $filters['offset'] : 0;
        unset($filters['limit'], $filters['offset']);

        $items = array_map([$this, 'sanitize'], $this->model->getAll($filters, $limit, $offset));

        Response::ok([
            'items'  => $items,
            'total'  => $this->model->count($filters),
            'limit'  => $limit,
            'offset' => $offset,
        ], 'Éléments récupérés avec succès');
    }

    // -- GET /api/users/{id} ---------------------------------------------------
    public function show(int $id): void
    {
        $item = $this->model->getById($id);

        if (!$item) {
            Response::notFound('Utilisateur non trouvé');
        }

        Response::ok($this->sanitize($item), 'Utilisateur récupéré avec succès');
    }

    // -- POST /api/users -------------------------------------------------------
    public function store(array $data): void
    {
        $data = Validator::validate($data, self::SCHEMA_CREATE);

        $data['password'] = password_hash($data['password'], PASSWORD_DEFAULT);

        $newId = $this->model->create($data);

        if (!$newId) {
            Response::serverError('Erreur lors de la création');
        }

        Response::created($this->sanitize($this->model->getById($newId)), 'Utilisateur créé avec succès');
    }

    // -- PUT /api/users/{id} ---------------------------------------------------
    public function update(int $id, array $data): void
    {
        $data = Validator::validate($data, self::SCHEMA_UPDATE);

        if (empty($data)) {
            Response::badRequest('Aucun champ valide fourni pour la mise à jour');
        }

        if (!$this->model->getById($id)) {
            Response::notFound('Utilisateur non trouvé');
        }

        if (isset($data['password'])) {
            $data['password'] = password_hash($data['password'], PASSWORD_DEFAULT);
        }

        if (!$this->model->update($id, $data)) {
            Response::serverError('Erreur lors de la mise à jour');
        }

        Response::ok($this->sanitize($this->model->getById($id)), 'Utilisateur mis à jour avec succès');
    }

    // -- DELETE /api/users/{id} ------------------------------------------------
    public function destroy(int $id): void
    {
        if (!$this->model->getById($id)) {
            Response::notFound('Utilisateur non trouvé');
        }

        if (!$this->model->delete($id)) {
            Response::serverError('Erreur lors de la suppression');
        }

        Response::ok(null, 'Utilisateur supprimé avec succès');
    }

    // -- Utilitaire : masquer le mot de passe dans les réponses ---------------
    private function sanitize(array $user): array
    {
        unset($user['password']);
        return $user;
    }
}