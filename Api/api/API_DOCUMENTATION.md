# 📚 Documentation API REST - Roleplay Database

## 🌐 URL de base
http://127.0.0.1/api/


## 📋 Ressources disponibles

- `/users` - Utilisateurs
- `/contacts` - Messages de contact
- `/games` - Parties de jeu
- `/maps` - Cartes de jeu
- `/characters` - Personnages
- `/statistics` - Statistiques de personnages
- `/markers` - Marqueurs sur les cartes
- `/categories` - Catégories de marqueurs
- `/player_lists` - Listes de joueurs par partie

---

## 🔧 Opérations d'installation

Mettez le dossiez api/ dans votre www/ wampserver et lancer le pour pouvoir appeler votre API

---

## 🔧 Opérations CRUD

### 1. **GET** - Récupérer des données

#### Récupérer tous les éléments
    GET /api/{resource}

**Exemples:**

- GET /api/users
- GET /api/characters
- GET /api/games

**Réponse (200 OK):**
```Json
{
"status": "success",
"message": "Éléments récupérés avec succès",
"data": {
    "items": [...],
    "total": 25,
    "limit": 100,
    "offset": 0
    }
}
```

#### Récupérer un élément par ID
    GET /api/{resource}/{id}

**Exemples:**
- GET /api/users/5
- GET /api/characters/1
- GET /api/maps/3

**Réponse (200 OK):**
```Json
{
"status": "success",
"message": "Élément récupéré avec succès",
"data": {
    "id_user": 5,
    "mail": "explorer@email.com",
    "username": "ExplorerX"
    }
}
```

#### Filtrer les résultats
    GET /api/{resource}?{param}={value}

**Exemples:**
- GET /api/characters?id_map=1
- GET /api/markers?id_category=2
- GET /api/statistics?id_character=3&nom_stat=Force

#### Pagination
    GET /api/{resource}?limit={n}&offset={m}

**Exemples:**
- GET /api/users?limit=10&offset=0
- GET /api/characters?limit=5&offset=10

---

### 2. **POST** - Créer un nouvel élément

    POST /api/{resource}
    Content-Type: application/json

    {données JSON}

### **⚠️ Attention : ⚠️** <br> Ne pas mettre d'ID dans votre JSON lors d'un post la base de donnée le gère automatiquement, si vous le faites vous aurez une erreur "400 Bad Request" avec comme JSON retour :
```JSON
{
  "status": "error",
  "message": "Données manquantes"
}
```

**Exemples:**

#### Créer un utilisateur
    POST /api/users
    Content-Type: application/json
```Json
{
"mail": "nouveau@email.com",
"username": "NouveauJoueur",
"password": "motdepasse123"
}
```

#### Créer un personnage
    POST /api/characters
    Content-Type: application/json
```Json
{
"id_map": 1,
"id_user": 5,
"name": "Aragorn",
"coord_x": 15.5,
"coord_y": 20.3,
"descritpion": "Rôdeur du Nord"
}
```

#### Créer un marqueur
    POST /api/markers
    Content-Type: application/json
```Json
{
"id_map": 2,
"id_category": "1",
"maker_name": "Trésor caché",
"coord_x": 12.4,
"coord_y": 18.7
}
```

**Réponse (201 Created):**

    {
    "status": "success",
    "message": "Élément créé avec succès",
    "data": {...}
    }

---

### 3. **PUT** - Mettre à jour un élément

    PUT /api/{resource}/{id}
    Content-Type: application/json

    {données à modifier}

**Exemples:**

#### Modifier un utilisateur
    PUT /api/users/5
    Content-Type: application/json
```Json
{
"mail": "nouvel_email@example.com",
"username": "ExplorerX_Updated"
}
```

#### Modifier les coordonnées d'un personnage
    PUT /api/characters/1
    Content-Type: application/json
```Json
{
"coord_x": 11.2,
"coord_y": 24.5
}
```

#### Modifier une statistique
    PUT /api/statistics/1
    Content-Type: application/json
```Json
{
"val_actuel": 15
}
```

**Réponse (200 OK):**
```Json
{
"status": "success",
"message": "Élément mis à jour avec succès",
"data": {...}
}
```

---

### 4. **DELETE** - Supprimer un élément

    DELETE /api/{resource}/{id}

**Exemples:**

- DELETE /api/users/9
- DELETE /api/markers/5
- DELETE /api/contacts/8

**Réponse (200 OK):**
```Json
{
"status": "success",
"message": "Élément supprimé avec succès"
}
```
---
### 5. **LOGIN** Se connecter et vérifier que le MdP soit le bon
    POST /api/login
    Content-Type: application/json
```Json
{
  "mail": "user@example.com",
  "password": "motdepasse_en_clair"
}
```

**Réponse (200 OK):**
```Json
{
  "status": "success",
  "message": "Connexion réussie",
  "data": {
    "id_user": 5,
    "username": "ExplorerX"
  }
}
```

**400 Bad Request – Données manquantes**
```Json
{
  "status": "error",
  "message": "Email ou mot de passe manquant"
}
```

**404 Not Found – Utilisateur introuvable**
```Json
{
  "status": "error",
  "message": "Utilisateur non trouvé"
}
```

**401 Unauthorized – Mot de passe incorrect**
```Json
{
  "status": "error",
  "message": "Mot de passe incorrect"
}
```

**500 Internal Server Error – Erreur serveur (par exemple problème de connexion à la base de données)**
```Json
{
  "status": "error",
  "message": "Erreur interne du serveur"
}
```

---

## 🔐 Mot de passe des parties (chiffrement AES-256)

Le champ `password` des parties (`/api/games`) est **chiffré en AES-256-CBC** avant d'être stocké en base de données. Contrairement aux mots de passe utilisateurs qui sont hachés de façon irréversible, ce chiffrement est **réversible** : l'API restitue automatiquement le mot de passe en clair dans toutes ses réponses.

### Ce qui est stocké en base

En base de données, la valeur brute ressemble à ceci — elle ne doit jamais être affichée directement :

    iv_en_base64:ciphertext_en_base64

### Ce que l'API renvoie

Lors d'un `GET`, `POST` ou `PUT`, le `password` renvoyé dans `data` est **toujours déchiffré et lisible** :

```json
{
  "status": "success",
  "message": "Partie récupérée avec succès",
  "data": {
    "id_game": 3,
    "game_name": "Campagne des Ombres",
    "password": "motdepasse123"
  }
}
```

Vous pouvez donc afficher ce champ directement dans votre interface sans aucun traitement supplémentaire.

### Créer une partie avec un mot de passe

Envoyez le mot de passe **en clair** dans le corps de la requête — l'API se charge du chiffrement :

    POST /api/games
    Content-Type: application/json
```json
{
  "game_name": "Campagne des Ombres",
  "password": "motdepasse123"
}
```

**Réponse (201 Created) :**
```json
{
  "status": "success",
  "message": "Partie créée avec succès",
  "data": {
    "id_game": 3,
    "game_name": "Campagne des Ombres",
    "password": "motdepasse123"
  }
}
```

### Modifier le mot de passe d'une partie

De même, envoyez le nouveau mot de passe **en clair** :

    PUT /api/games/3
    Content-Type: application/json
```json
{
  "password": "nouveau_mdp"
}
```

L'ancien mot de passe est remplacé par le nouveau, rechiffré automatiquement.

### ⚠️ Règle à respecter

> **Ne jamais stocker ni afficher la valeur brute** issue de la base de données. Passez toujours par l'API pour récupérer le mot de passe : elle garantit qu'il est déchiffré avant de vous le transmettre.

---

## ⚠️ Codes d'erreur

| Code | Signification | Exemple |
|------|---------------|---------|
| 200 | Succès | Données récupérées/modifiées |
| 201 | Créé | Nouvel élément créé |
| 400 | Requête invalide | Données manquantes ou incorrectes |
| 404 | Non trouvé | Ressource ou ID inexistant |
| 405 | Méthode non autorisée | Mauvaise méthode HTTP |
| 500 | Erreur serveur | Problème de base de données |

**Exemple de réponse d'erreur:**
```Json
{
"status": "error",
"message": "Élément non trouvé"
}
```

---

## 🚀 Extension de l'API

### Ajouter une nouvelle table

1. Ouvrir `index.php`
2. Ajouter une entrée dans la constante `GENERIC_RESOURCES` :
```php
'nom_route' => ['table' => 'NomTable', 'pk' => 'cle_primaire', 'label' => 'Libellé']
```

### Ajouter une route personnalisée

Créer un nouveau contrôleur dans `controllers/MonController.php` et déclarer les routes correspondantes dans `index.php`.

### Exemple de route personnalisée :
```php
// Route spéciale: récupérer tous les personnages d'une carte avec leurs stats
if ($resource === 'maps' && $id && isset($_GET['with_characters'])) {
    $query = "SELECT c.*, s.* FROM Characters c
    LEFT JOIN Statistics s ON c.id_character = s.id_character
    WHERE c.id_map = :id";
    $stmt = $db->prepare($query);
    $stmt->bindValue(':id', $id);
    $stmt->execute();
    Response::ok($stmt->fetchAll());
}
```

---

## 📝 Notes importantes

- Les mots de passe **utilisateurs** sont hachés avec `password_hash()` (irréversible)
- Les mots de passe **parties** sont chiffrés en AES-256-CBC (réversible, renvoyés en clair par l'API)
- La pagination par défaut est de 100 éléments
- Tous les filtres sont appliqués avec des conditions AND
- Les clés étrangères doivent exister avant insertion