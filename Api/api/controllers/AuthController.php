<?php

require_once __DIR__ . '/../helpers/Response.php';

/**
 * Contrôleur d'authentification
 * Gère : POST /api/login
 */
class AuthController
{
    private PDO $db;

    public function __construct(PDO $db)
    {
        $this->db = $db;
    }

    /**
     * POST /api/login
     */
    public function login(array $data): void
    {
        $mail     = $data['mail']     ?? null;
        $password = $data['password'] ?? null;

        if (!$mail || !$password) {
            Response::badRequest('Email ou mot de passe manquant');
        }

        $stmt = $this->db->prepare('SELECT * FROM Users WHERE mail = :mail LIMIT 1');
        $stmt->bindValue(':mail', $mail);
        $stmt->execute();
        $user = $stmt->fetch();

        if (!$user) {
            Response::notFound('Utilisateur non trouvé');
        }

        if (!password_verify($password, $user['password'])) {
            Response::unauthorized('Mot de passe incorrect');
        }

        Response::ok([
            'id_user'  => $user['id_user'],
            'username' => $user['username'],
        ], 'Connexion réussie');
    }
}