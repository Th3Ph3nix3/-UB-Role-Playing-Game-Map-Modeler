<?php

/**
 * Helper pour envoyer des réponses JSON formatées
 */
class Response
{
    /**
     * Envoyer une réponse JSON
     * @param int    $code    Code HTTP
     * @param mixed  $data    Données à renvoyer (optionnel)
     * @param string $message Message optionnel
     */
    public static function send(int $code, $data = null, string $message = ''): void
    {
        http_response_code($code);

        $response = [
            'status' => ($code >= 200 && $code < 300) ? 'success' : 'error'
        ];

        if (!empty($message)) {
            $response['message'] = $message;
        }

        if ($data !== null) {
            $response['data'] = $data;
        }

        echo json_encode($response, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
        exit();
    }

    /** Raccourcis sémantiques */
    public static function ok($data = null, string $message = ''): void
    {
        self::send(200, $data, $message);
    }

    public static function created($data = null, string $message = ''): void
    {
        self::send(201, $data, $message);
    }

    public static function badRequest(string $message = 'Requête invalide'): void
    {
        self::send(400, null, $message);
    }

    public static function unauthorized(string $message = 'Non autorisé'): void
    {
        self::send(401, null, $message);
    }

    public static function notFound(string $message = 'Ressource non trouvée'): void
    {
        self::send(404, null, $message);
    }

    public static function methodNotAllowed(string $message = 'Méthode non autorisée'): void
    {
        self::send(405, null, $message);
    }

    public static function serverError(string $message = 'Erreur interne du serveur'): void
    {
        self::send(500, null, $message);
    }
}