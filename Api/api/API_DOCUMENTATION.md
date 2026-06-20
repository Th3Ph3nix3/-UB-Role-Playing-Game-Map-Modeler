# 📚 Documentation API REST - Roleplay Database

## 🌐 URL de base
http://127.0.0.1/api/


## 📋 Ressources disponibles

| Route | Table | Description |
|---|---|---|
| `/users` | Users | Utilisateurs |
| `/contacts` | Contacts | Messages de contact |
| `/games` | Games | Parties de jeu |
| `/maps` | Maps | Cartes de jeu |
| `/characters` | Characters | Personnages |
| `/statistics` | Statistics | Statistiques de personnages |
| `/markers` | Markers | Marqueurs sur les cartes |
| `/categories` | Category | Catégories de marqueurs |
| `/player_lists` | Player_Lists | Listes de joueurs par partie |

---

## 🔧 Opérations d'installation

Mettez le dossier `api/` dans votre `www/` WampServer et lancez-le pour pouvoir appeler votre API.

---

## ✅ Validation des données

Toutes les requêtes `POST` et `PUT` sont **validées avant insertion en base de données**. Si les données envoyées sont incorrectes ou incomplètes, l'API renvoie une réponse `422 Unprocessable Entity` avec le détail de chaque erreur.

### Structure de la réponse d'erreur de validation (422)
```json
{
  "status": "error",
  "message": "Les données envoyées sont invalides.",
  "errors": {
    "mail": "Le champ « mail » doit être une adresse email valide.",
    "username": "Le champ « username » est obligatoire.",
    "age": "Le champ « age » n'est pas autorisé."
  }
}
```

### Règles appliquées

| Règle | Description | Exemple de message d'erreur |
|---|---|---|
| Champ obligatoire absent | Un champ `required` est manquant ou vide | `Le champ « username » est obligatoire.` |
| Mauvais type | Entier attendu mais string reçue, email malformé… | `Le champ « id_map » doit être un nombre entier.` |
| Valeur trop courte | Longueur inférieure au minimum autorisé | `Le champ « password » doit contenir au moins 6 caractère(s).` |
| Valeur trop longue | Longueur supérieure au maximum autorisé | `Le champ « username » ne doit pas dépasser 50 caractère(s).` |
| Valeur hors limites | Nombre en dehors de la plage min/max | `Le champ « val_actuel » doit être supérieur ou égal à 0.` |
| Champ non autorisé | Tentative d'injecter une colonne inconnue ou la clé primaire | `Le champ « id_user » n'est pas autorisé.` |

### Champs acceptés par ressource

#### `/users`
| Champ | Type | POST | PUT | Contraintes |
|---|---|---|---|---|
| `mail` | email | ✅ obligatoire | ⬜ facultatif | max 180 car. |
| `username` | string | ✅ obligatoire | ⬜ facultatif | min 2, max 50 car. |
| `password` | string | ✅ obligatoire | ⬜ facultatif | min 6, max 255 car. |

#### `/games`
| Champ | Type | POST | PUT | Contraintes |
|---|---|---|---|---|
| `game_name` | string | ✅ obligatoire | ⬜ facultatif | min 1, max 100 car. |
| `id_mj` | integer | ✅ obligatoire | ⬜ facultatif | - |
| `password` | string | ✅ obligatoire | ⬜ facultatif | min 1, max 255 car. |

#### `/maps`
| Champ | Type | POST | PUT | Contraintes |
|---|---|---|---|---|
| `map_name` | string | ✅ obligatoire | ⬜ facultatif | min 1, max 100 car. |
| `id_game` | int | ✅ obligatoire | ⬜ facultatif | min 1 |

#### `/characters`
| Champ | Type | POST | PUT | Contraintes |
|---|---|---|---|---|
| `id_map` | int | ✅ obligatoire | ⬜ facultatif | min 1 |
| `id_user` | int | ✅ obligatoire | ⬜ facultatif | min 1 |
| `name` | string | ✅ obligatoire | ⬜ facultatif | min 1, max 100 car. |
| `coord_x` | float | ⬜ facultatif | ⬜ facultatif | — |
| `coord_y` | float | ⬜ facultatif | ⬜ facultatif | — |
| `descritpion` | string | ⬜ facultatif | ⬜ facultatif | max 2000 car. |

#### `/statistics`
| Champ | Type | POST | PUT | Contraintes |
|---|---|---|---|---|
| `id_character` | int | ✅ obligatoire | ⬜ facultatif | min 1 |
| `nom_stat` | string | ✅ obligatoire | ⬜ facultatif | min 1, max 100 car. |
| `val_max` | int | ⬜ facultatif | ⬜ facultatif | min 0 |
| `val_actuel` | int | ⬜ facultatif | ⬜ facultatif | min 0 |

#### `/markers`
| Champ | Type | POST | PUT | Contraintes |
|---|---|---|---|---|
| `id_map` | int | ✅ obligatoire | ⬜ facultatif | min 1 |
| `id_category` | int | ✅ obligatoire | ⬜ facultatif | min 1 |
| `maker_name` | string | ✅ obligatoire | ⬜ facultatif | min 1, max 100 car. |
| `coord_x` | float | ⬜ facultatif | ⬜ facultatif | — |
| `coord_y` | float | ⬜ facultatif | ⬜ facultatif | — |

#### `/categories`
| Champ | Type | POST | PUT | Contraintes |
|---|---|---|---|---|
| `category_name` | string | ✅ obligatoire | ⬜ facultatif | min 1, max 100 car. |

#### `/contacts`
| Champ | Type | POST | PUT | Contraintes |
|---|---|---|---|---|
| `nom` | string | ✅ obligatoire | ⬜ facultatif | min 1, max 100 car. |
| `mail` | email | ✅ obligatoire | ⬜ facultatif | — |
| `message` | string | ✅ obligatoire | ⬜ facultatif | min 1, max 2000 car. |

#### `/player_lists` et `/player_lists/join`
| Champ | Type | POST | PUT | Contraintes |
|---|---|---|---|---|
| `id_game` | int | ✅ obligatoire | ⬜ facultatif | min 1 |
| `id_player` | int | ✅ obligatoire | ⬜ facultatif | min 1 |
| `last_connection` | string | ⬜ facultatif | ⬜ facultatif | max 19 car. (format `Y-m-d H:i:s`) |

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
```json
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
```json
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

**⚠️ Ne pas inclure l'ID** dans le corps de la requête : la base de données le génère automatiquement. Tout champ non déclaré dans le schéma de la ressource sera **rejeté** avec une erreur `422`.

#### Créer un utilisateur
    POST /api/users
    Content-Type: application/json
```json
{
  "mail": "nouveau@email.com",
  "username": "NouveauJoueur",
  "password": "motdepasse123"
}
```

#### Créer un personnage
    POST /api/characters
    Content-Type: application/json
```json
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
```json
{
  "id_map": 2,
  "id_category": 1,
  "maker_name": "Trésor caché",
  "coord_x": 12.4,
  "coord_y": 18.7
}
```

**Réponse (201 Created):**
```json
{
  "status": "success",
  "message": "Élément créé avec succès",
  "data": { ... }
}
```

**Réponse (422 Unprocessable Entity) — données invalides :**
```json
{
  "status": "error",
  "message": "Les données envoyées sont invalides.",
  "errors": {
    "mail": "Le champ « mail » doit être une adresse email valide.",
    "password": "Le champ « password » doit contenir au moins 6 caractère(s)."
  }
}
```

---

### 3. **PUT** - Mettre à jour un élément

    PUT /api/{resource}/{id}
    Content-Type: application/json

Les mises à jour sont **partielles** : vous n'envoyez que les champs à modifier. Tout champ non déclaré dans le schéma sera rejeté.

#### Modifier un utilisateur
    PUT /api/users/5
    Content-Type: application/json
```json
{
  "mail": "nouvel_email@example.com",
  "username": "ExplorerX_Updated"
}
```

#### Modifier les coordonnées d'un personnage
    PUT /api/characters/1
    Content-Type: application/json
```json
{
  "coord_x": 11.2,
  "coord_y": 24.5
}
```

#### Modifier une statistique
    PUT /api/statistics/1
    Content-Type: application/json
```json
{
  "val_actuel": 15
}
```

**Réponse (200 OK):**
```json
{
  "status": "success",
  "message": "Élément mis à jour avec succès",
  "data": { ... }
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
```json
{
  "status": "success",
  "message": "Élément supprimé avec succès"
}
```

---

### 5. **LOGIN** - Se connecter

    POST /api/login
    Content-Type: application/json
```json
{
  "mail": "user@example.com",
  "password": "motdepasse_en_clair"
}
```

**Réponse (200 OK):**
```json
{
  "status": "success",
  "message": "Connexion réussie",
  "data": {
    "id_user": 5,
    "username": "ExplorerX"
  }
}
```

**400 Bad Request – Email ou mot de passe manquant**
```json
{
  "status": "error",
  "message": "Les données envoyées sont invalides.",
  "errors": {
    "mail": "Le champ « mail » est obligatoire."
  }
}
```

**404 Not Found – Utilisateur introuvable**
```json
{ "status": "error", "message": "Utilisateur non trouvé" }
```

**401 Unauthorized – Mot de passe incorrect**
```json
{ "status": "error", "message": "Mot de passe incorrect" }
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

### Créer une partie avec un mot de passe

Envoyez le mot de passe **en clair** — l'API se charge du chiffrement :

    POST /api/games
    Content-Type: application/json
```json
{
  "game_name": "Campagne des Ombres",
  "password": "motdepasse123"
}
```

### Modifier le mot de passe d'une partie

    PUT /api/games/3
    Content-Type: application/json
```json
{
  "password": "nouveau_mdp"
}
```

### ⚠️ Règle à respecter

> **Ne jamais stocker ni afficher la valeur brute** issue de la base de données. Passez toujours par l'API pour récupérer le mot de passe : elle garantit qu'il est déchiffré avant de vous le transmettre.

---

## ⚠️ Codes d'erreur

| Code | Signification | Exemple de situation |
|---|---|---|
| 200 | Succès | Données récupérées / modifiées / supprimées |
| 201 | Créé | Nouvel élément inséré en base |
| 400 | Requête invalide | ID manquant, aucun champ fourni pour un PUT |
| 401 | Non autorisé | Mot de passe de connexion incorrect |
| 404 | Non trouvé | Ressource ou ID inexistant |
| 405 | Méthode non autorisée | GET sur une route POST uniquement |
| 422 | Données invalides | Champ manquant, mauvais type, valeur hors limites, champ non autorisé |
| 500 | Erreur serveur | Problème de base de données |

**Exemple de réponse d'erreur générique :**
```json
{
  "status": "error",
  "message": "Élément non trouvé"
}
```

---

## 🚀 Extension de l'API

### Ajouter une nouvelle table générique

Dans `index.php`, ajouter une entrée dans la constante `GENERIC_RESOURCES` avec ses schémas :

```php
'nom_route' => [
    'table' => 'NomTable',
    'pk'    => 'cle_primaire',
    'label' => 'Libellé',
    'schema_create' => [
        'champ1' => ['type' => 'string', 'required' => true,  'max' => 100],
        'champ2' => ['type' => 'int',    'required' => false, 'min' => 1],
    ],
    'schema_update' => [
        'champ1' => ['type' => 'string', 'required' => false, 'max' => 100],
        'champ2' => ['type' => 'int',    'required' => false, 'min' => 1],
    ],
],
```

### Types disponibles dans les schémas

| Type | Description |
|---|---|
| `string` | Chaîne de caractères |
| `int` | Nombre entier |
| `float` | Nombre décimal |
| `email` | Adresse email (format validé) |
| `bool` | Booléen (true/false) |

### Ajouter une route avec logique métier

Créer un fichier `controllers/MonController.php` et déclarer la route dans `index.php`.

---

## 📝 Notes importantes

- Les mots de passe **utilisateurs** sont hachés avec `password_hash()` (irréversible) et ne sont jamais renvoyés dans les réponses
- Les mots de passe **parties** sont chiffrés en AES-256-CBC (réversible, renvoyés en clair par l'API)
- Tout champ non déclaré dans le schéma d'une ressource est **automatiquement rejeté** (protection contre l'injection de colonnes)
- La pagination par défaut est de **100 éléments**
- Tous les filtres GET sont appliqués avec des conditions **AND**
- Les clés étrangères doivent exister avant insertion