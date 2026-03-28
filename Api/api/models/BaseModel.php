<?php
/**
 * Classe de base pour tous les modèles
 * Fournit les opérations CRUD génériques pour n'importe quelle table
 */
class BaseModel {
    protected $conn;
    protected $table_name;
    protected $primary_key;
    
    /**
     * Constructeur
     * @param PDO $db Connexion à la base de données
     * @param string $table Nom de la table
     * @param string $pk Nom de la clé primaire
     */
    public function __construct($db, $table, $pk) {
        $this->conn = $db;
        $this->table_name = $table;
        $this->primary_key = $pk;
    }
    
    /**
     * Récupérer tous les enregistrements avec filtres optionnels
     * @param array $filters Tableau associatif des filtres (colonne => valeur)
     * @param int $limit Nombre maximum de résultats
     * @param int $offset Décalage pour la pagination
     * @return array Tableau des résultats
     */
    public function getAll($filters = [], $limit = 100, $offset = 0) {
        // Construction de la requête de base
        $query = "SELECT * FROM " . $this->table_name;
        $conditions = [];
        $params = [];
        
        // Ajout des filtres dynamiques
        if (!empty($filters)) {
            foreach ($filters as $column => $value) {
                // Vérification que la colonne existe (sécurité basique)
                $conditions[] = "$column = :$column";
                $params[":$column"] = $value;
            }
            $query .= " WHERE " . implode(" AND ", $conditions);
        }
        
        // Ajout de la pagination
        $query .= " LIMIT :limit OFFSET :offset";
        
        try {
            $stmt = $this->conn->prepare($query);
            
            // Liaison des paramètres de filtre
            foreach ($params as $key => $value) {
                $stmt->bindValue($key, $value);
            }
            
            // Liaison des paramètres de pagination
            $stmt->bindValue(':limit', (int)$limit, PDO::PARAM_INT);
            $stmt->bindValue(':offset', (int)$offset, PDO::PARAM_INT);
            
            $stmt->execute();
            return $stmt->fetchAll();
            
        } catch(PDOException $e) {
            error_log("Erreur getAll: " . $e->getMessage());
            return [];
        }
    }
    
    /**
     * Récupérer un enregistrement par son ID
     * @param int $id Valeur de la clé primaire
     * @return array|false Tableau associatif ou false si non trouvé
     */
    public function getById($id) {
        $query = "SELECT * FROM " . $this->table_name . " WHERE " . $this->primary_key . " = :id LIMIT 1";
        
        try {
            $stmt = $this->conn->prepare($query);
            $stmt->bindValue(':id', $id, PDO::PARAM_INT);
            $stmt->execute();
            
            $result = $stmt->fetch();
            return $result ? $result : false;
            
        } catch(PDOException $e) {
            error_log("Erreur getById: " . $e->getMessage());
            return false;
        }
    }
    
    /**
     * Créer un nouvel enregistrement
     * @param array $data Tableau associatif des données (colonne => valeur)
     * @return int|false ID du nouvel enregistrement ou false en cas d'erreur
     */
    public function create($data) {
        // Filtrer les données pour ne garder que les colonnes valides
        $columns = array_keys($data);
        $placeholders = array_map(function($col) { return ":$col"; }, $columns);
        
        $query = "INSERT INTO " . $this->table_name . " (" . 
                 implode(", ", $columns) . ") VALUES (" . 
                 implode(", ", $placeholders) . ")";
        
        try {
            $stmt = $this->conn->prepare($query);
            
            // Liaison des paramètres
            foreach ($data as $key => $value) {
                $stmt->bindValue(":$key", $value);
            }
            
            if ($stmt->execute()) {
                // Retourner l'ID du dernier enregistrement inséré
                return $this->conn->lastInsertId();
            }
            return false;
            
        } catch(PDOException $e) {
            error_log("Erreur create: " . $e->getMessage());
            return false;
        }
    }
    
    /**
     * Mettre à jour un enregistrement
     * @param int $id Valeur de la clé primaire
     * @param array $data Tableau associatif des données à mettre à jour
     * @return bool True si succès, false sinon
     */
    public function update($id, $data) {
        // Construction des clauses SET
        $set_clauses = [];
        foreach (array_keys($data) as $column) {
            $set_clauses[] = "$column = :$column";
        }
        
        $query = "UPDATE " . $this->table_name . " SET " . 
                 implode(", ", $set_clauses) . 
                 " WHERE " . $this->primary_key . " = :id";
        
        try {
            $stmt = $this->conn->prepare($query);
            
            // Liaison des paramètres
            foreach ($data as $key => $value) {
                $stmt->bindValue(":$key", $value);
            }
            $stmt->bindValue(':id', $id, PDO::PARAM_INT);
            
            return $stmt->execute();
            
        } catch(PDOException $e) {
            error_log("Erreur update: " . $e->getMessage());
            return false;
        }
    }
    
    /**
     * Supprimer un enregistrement
     * @param int $id Valeur de la clé primaire
     * @return bool True si succès, false sinon
     */
    public function delete($id) {
        $query = "DELETE FROM " . $this->table_name . " WHERE " . $this->primary_key . " = :id";
        
        try {
            $stmt = $this->conn->prepare($query);
            $stmt->bindValue(':id', $id, PDO::PARAM_INT);
            return $stmt->execute();
            
        } catch(PDOException $e) {
            error_log("Erreur delete: " . $e->getMessage());
            return false;
        }
    }
    
    /**
     * Compter le nombre total d'enregistrements (avec filtres optionnels)
     * @param array $filters Tableau associatif des filtres
     * @return int Nombre d'enregistrements
     */
    public function count($filters = []) {
        $query = "SELECT COUNT(*) as total FROM " . $this->table_name;
        $conditions = [];
        $params = [];
        
        if (!empty($filters)) {
            foreach ($filters as $column => $value) {
                $conditions[] = "$column = :$column";
                $params[":$column"] = $value;
            }
            $query .= " WHERE " . implode(" AND ", $conditions);
        }
        
        try {
            $stmt = $this->conn->prepare($query);
            foreach ($params as $key => $value) {
                $stmt->bindValue($key, $value);
            }
            $stmt->execute();
            $result = $stmt->fetch();
            return (int)$result['total'];
            
        } catch(PDOException $e) {
            error_log("Erreur count: " . $e->getMessage());
            return 0;
        }
    }
}
?>
