<?php

require_once __DIR__ . '/../helpers/Response.php';
require_once __DIR__ . '/../helpers/Validator.php';

/**
 * Contrôleur d'authentification
 * Gère : POST /api/login
 */
class AuthController
{
    private PDO $db;

    // -- Schéma de validation --------------------------------------------------
    private const SCHEMA = [
        'mail'     => ['type' => 'email',  'required' => true],
        'password' => ['type' => 'string', 'required' => true, 'min' => 1],
    ];

    public function __construct(PDO $db)
    {
        $this->db = $db;
    }

    // -- POST /api/login -------------------------------------------------------
    public function login(array $data): void
    {
        $data = Validator::validate($data, self::SCHEMA);

        $stmt = $this->db->prepare('SELECT * FROM Users WHERE mail = :mail LIMIT 1');
        $stmt->bindValue(':mail', $data['mail']);
        $stmt->execute();
        $user = $stmt->fetch();

        if (!$user) {
            Response::notFound('Utilisateur non trouvé');
        }

        if (!password_verify($data['password'], $user['password'])) {
            Response::unauthorized('Mot de passe incorrect');
        }

        Response::ok([
            'id_user'  => $user['id_user'],
            'username' => $user['username'],
        ], 'Connexion réussie');
    }
}