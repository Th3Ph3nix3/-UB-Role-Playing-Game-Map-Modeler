<?php

require_once __DIR__ . '/../helpers/Response.php';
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

        $items = $this->model->getAll($filters, $limit, $offset);
        $total = $this->model->count($filters);

        // Ne jamais renvoyer les mots de passe
        $items = array_map([$this, 'sanitize'], $items);

        Response::ok([
            'items'  => $items,
            'total'  => $total,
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
        if (empty($data)) {
            Response::badRequest('Données manquantes');
        }

        if (isset($data['password'])) {
            $data['password'] = password_hash($data['password'], PASSWORD_DEFAULT);
        }

        $newId = $this->model->create($data);

        if (!$newId) {
            Response::serverError('Erreur lors de la création');
        }

        $item = $this->sanitize($this->model->getById($newId));
        Response::created($item, 'Utilisateur créé avec succès');
    }

    // -- PUT /api/users/{id} ---------------------------------------------------
    public function update(int $id, array $data): void
    {
        if (empty($data)) {
            Response::badRequest('Données manquantes');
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

        $item = $this->sanitize($this->model->getById($id));
        Response::ok($item, 'Utilisateur mis à jour avec succès');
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