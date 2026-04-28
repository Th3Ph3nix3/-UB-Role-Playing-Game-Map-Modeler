<?php
/**
 * Classe de gestion de la connexion à la base de données
 * Utilise PDO pour une meilleure sécurité et gestion des erreurs
 */


define('ENCRYPTION_KEY', 'AtlasMeilleurProjetDeSAEdeLIUTEver');

class Database {
    // Paramètres de connexion
    private $host = "localhost";
    private $db_name = "rp_database";
    private $username = "root";
    private $password = "";
    public $conn;

    /**
     * Obtenir la connexion à la base de données
     * @return PDO|null Retourne l'objet PDO ou null en cas d'erreur
     */
    public function getConnection() {
        $this->conn = null;
        
        try {
            // Création de la connexion PDO avec options de sécurité
            $this->conn = new PDO(
                "mysql:host=" . $this->host . ";dbname=" . $this->db_name . ";charset=utf8",
                $this->username,
                $this->password
            );
            
            // Mode d'erreur : lance des exceptions
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            
            // Retourne les résultats sous forme de tableau associatif
            $this->conn->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
            
        } catch(PDOException $exception) {
            // En production, logger l'erreur au lieu de l'afficher
            error_log("Erreur de connexion: " . $exception->getMessage());
            return null;
        }
        
        return $this->conn;
    }
}
?>
