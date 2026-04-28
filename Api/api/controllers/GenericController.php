<?php

require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../helpers/Validator.php';
require_once __DIR__ . '/../models/BaseModel.php';

/**
 * Contrôleur générique CRUD
 * Utilisé pour les ressources sans logique métier spécifique :
 * contacts, characters, statistics, markers, categories
 *
 * GET    /api/{resource}        → liste (avec filtres et pagination)
 * GET    /api/{resource}/{id}   → détail
 * POST   /api/{resource}        → création
 * PUT    /api/{resource}/{id}   → mise à jour
 * DELETE /api/{resource}/{id}   → suppression
 */
class GenericController
{
    private BaseModel $model;
    private string    $resourceLabel;
    private array     $schemaCreate;
    private array     $schemaUpdate;

    /**
     * @param PDO    $db            Connexion PDO
     * @param string $table         Nom de la table SQL
     * @param string $primaryKey    Nom de la clé primaire
     * @param string $resourceLabel Libellé lisible (pour les messages)
     * @param array  $schemaCreate  Schéma de validation pour POST
     * @param array  $schemaUpdate  Schéma de validation pour PUT
     */
    public function __construct(
        PDO    $db,
        string $table,
        string $primaryKey,
        string $resourceLabel = 'Élément',
        array  $schemaCreate  = [],
        array  $schemaUpdate  = []
    ) {
        $this->model         = new BaseModel($db, $table, $primaryKey);
        $this->resourceLabel = $resourceLabel;
        $this->schemaCreate  = $schemaCreate;
        $this->schemaUpdate  = $schemaUpdate;
    }

    // -- GET /api/{resource} ---------------------------------------------------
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
        ], "{$this->resourceLabel}s récupérés avec succès");
    }

    // -- GET /api/{resource}/{id} ----------------------------------------------
    public function show(int $id): void
    {
        $item = $this->model->getById($id);

        if (!$item) {
            Response::notFound("{$this->resourceLabel} non trouvé");
        }

        Response::ok($item, "{$this->resourceLabel} récupéré avec succès");
    }

    // -- POST /api/{resource} --------------------------------------------------
    public function store(array $data): void
    {
        if (!empty($this->schemaCreate)) {
            $data = Validator::validate($data, $this->schemaCreate);
        } elseif (empty($data)) {
            Response::badRequest('Données manquantes');
        }

        $newId = $this->model->create($data);

        if (!$newId) {
            Response::serverError('Erreur lors de la création');
        }

        Response::created($this->model->getById($newId), "{$this->resourceLabel} créé avec succès");
    }

    // -- PUT /api/{resource}/{id} ----------------------------------------------
    public function update(int $id, array $data): void
    {
        if (!empty($this->schemaUpdate)) {
            $data = Validator::validate($data, $this->schemaUpdate);
        }

        if (empty($data)) {
            Response::badRequest('Aucun champ valide fourni pour la mise à jour');
        }

        if (!$this->model->getById($id)) {
            Response::notFound("{$this->resourceLabel} non trouvé");
        }

        if (!$this->model->update($id, $data)) {
            Response::serverError('Erreur lors de la mise à jour');
        }

        Response::ok($this->model->getById($id), "{$this->resourceLabel} mis à jour avec succès");
    }

    // -- DELETE /api/{resource}/{id} -------------------------------------------
    public function destroy(int $id): void
    {
        if (!$this->model->getById($id)) {
            Response::notFound("{$this->resourceLabel} non trouvé");
        }

        if (!$this->model->delete($id)) {
            Response::serverError('Erreur lors de la suppression');
        }

        Response::ok(null, "{$this->resourceLabel} supprimé avec succès");
    }
}