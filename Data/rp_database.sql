DROP DATABASE IF EXISTS rp_database;
CREATE DATABASE rp_database;
USE rp_database;

-- Création des tables --

CREATE TABLE Users(
    id_user INT AUTO_INCREMENT PRIMARY KEY,
    mail VARCHAR(100) NOT NULL UNIQUE,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL
);

CREATE TABLE Contacts(
    id_contact INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    subjects VARCHAR(100) NOT NULL,
    message VARCHAR(500) NOT NULL,
    submitted_at DATETIME,
    FOREIGN KEY (username) REFERENCES Users(username)
);

CREATE TABLE Player_Lists(
	id_list INT AUTO_INCREMENT PRIMARY KEY,
    id_game INT NOT NULL,
    id_player INT NOT NULL,
    FOREIGN KEY (id_game) REFERENCES Games(id_game),
    FOREIGN KEY (id_player) REFERENCES Users(id_user)
);

CREATE TABLE Games(
	id_game INT AUTO_INCREMENT PRIMARY KEY,
    id_mj INT,
    game_name VARCHAR(50),
    password VARCHAR(50),
    log VARCHAR(50),
    FOREIGN KEY (id_mj) REFERENCES Users(id_user)
);

CREATE TABLE Maps(
    id_map INT AUTO_INCREMENT PRIMARY KEY,
    map_name VARCHAR(100),
    file_location VARCHAR(150) NOT NULL UNIQUE,
    id_game INT NOT NULL UNIQUE,
    FOREIGN KEY (id_game) REFERENCES Games(id_game)
);

CREATE TABLE Characters(
	id_character INT AUTO_INCREMENT PRIMARY KEY,
    id_map INT NOT NULL,
    id_user INT NOT NULL,
    name VARCHAR(50) NOT NULL,
    illustration VARCHAR(50),
    coord_x FLOAT NOT NULL,
    coord_y FLOAT NOT NULL,
    descritpion VARCHAR(250),
    FOREIGN KEY (id_map) REFERENCES Maps(id_map),
    FOREIGN KEY (id_user) REFERENCES Users(id_user)
);

CREATE TABLE Statistics(
	id_stat INT AUTO_INCREMENT PRIMARY KEY,
    id_character INT NOT NULL,
    nom_stat VARCHAR(50) NOT NULL,
    val_min INT NOT NULL,
    val_max INT NOT NULL,
    val_actuel INT NOT NULL,
    FOREIGN KEY (id_character) REFERENCES Characters(id_character)
);

CREATE TABLE Markers(
	id_marker INT AUTO_INCREMENT PRIMARY KEY,
    id_map INT NOT NULL,
    id_category VARCHAR(50) NOT NULL,
    maker_name VARCHAR(50) NOT NULL,
    icon VARCHAR(50),
    color VARCHAR(50),
    coord_x FLOAT NOT NULL,
    coord_y FLOAT NOT NULL,
    descritpion VARCHAR(250),
    FOREIGN KEY (id_category) REFERENCES Category(id_category),
    FOREIGN KEY (id_map) REFERENCES Maps(id_map)
);

CREATE TABLE Category(
	id_category INT AUTO_INCREMENT PRIMARY KEY,
    label VARCHAR(50) NOT NULL UNIQUE,
    default_icon VARCHAR(50) NOT NULL UNIQUE,
    default_color VARCHAR(8) NOT NULL UNIQUE
);

-- Données fictives --

-- Utilisateurs
INSERT INTO Users (id_user, mail, username, password) VALUES
(5, 'explorer@email.com', 'ExplorerX', 'hashed_password_5'),
(6, 'healer@email.com', 'HealerMoon', 'hashed_password_6'),
(7, 'warrior@email.com', 'SteelBlade', 'hashed_password_7'),
(8, 'strategist@email.com', 'MindMaster', 'hashed_password_8');

-- Contacts
INSERT INTO Contacts (id_contact, username, subjects, message, submitted_at) VALUES
(4, 'ExplorerX', 'Problème de connexion', 'Impossible de rejoindre la partie du MJ.', '2025-10-05 18:22:00'),
(5, 'SteelBlade', 'Suggestion', 'Serait-il possible d’ajouter un mode nuit sur la carte ?', '2025-10-06 13:55:00'),
(6, 'HealerMoon', 'Bug d’affichage', 'Les statistiques de mon personnage ne se mettent pas à jour.', '2025-10-07 11:40:00'),
(7, 'MindMaster', 'Idée de scénario', 'Et si on jouait une campagne spatiale ?', '2025-10-08 16:15:00');

-- Parties
INSERT INTO Games (id_game, id_mj, password, log) VALUES
(1, 1, 'gamepass1', 'log_game_1.txt'),
(2, 1, 'gamepass2', 'log_game_2.txt'),
(3, 4, NULL, 'log_game_3.txt'),
(4, 1, 'secretpass', 'log_game_4.txt');

-- Cartes
INSERT INTO Maps (id_map, map_name, file_location, id_game) VALUES
(1, 'Forêt Enchantée', '/maps/forest_enchanted.map', 1),
(2, 'Désert Maudit', '/maps/desert_cursed.map', 2),
(3, 'Cité Perdue', '/maps/lost_city.map', 3),
(4, 'Forteresse de Glace', '/maps/ice_fortress.map', 4);

-- Player_Lists des parties
INSERT INTO Player_Lists (id_list, id_game, id_player) VALUES
(1, 1, 2),
(2, 1, 3),
(3, 2, 3),
(4, 3, 2),
(5, 2, 5),
(6, 3, 6),
(7, 4, 7),
(8, 4, 8);

-- Personnages
INSERT INTO Characters (id_character, id_map, id_user, name, illustration, coord_x, coord_y, descritpion) VALUES
(1, 1, 2, 'Elandor', 'elf.png', 10.5, 23.1, 'Archer agile maîtrisant la forêt.'),
(2, 1, 3, 'Ragnar', 'warrior.png', 12.0, 20.7, 'Guerrier robuste venu du nord.'),
(3, 2, 5, 'Sahir', 'explorer.png', 5.8, 15.2, 'Voyageur du désert, toujours curieux.'),
(4, 3, 6, 'Lunara', 'healer.png', 8.4, 9.9, 'Guérisseuse capable de purifier les malédictions.'),
(5, 4, 7, 'Kael', 'knight.png', 14.2, 19.5, 'Chevalier protecteur du royaume de glace.'),
(6, 4, 8, 'Miraq', 'mage.png', 13.7, 17.6, 'Mage stratège jouant avec l’esprit de ses ennemis.');

-- Statistiques des personnages
INSERT INTO Statistics (id_stat, id_character, nom_stat, val_min, val_max, val_actuel) VALUES
(1, 1, 'Force', 1, 20, 13),
(2, 1, 'Agilité', 1, 20, 17),
(3, 2, 'Force', 1, 20, 18),
(4, 3, 'Intelligence', 1, 20, 15),
(5, 4, 'Sagesse', 1, 20, 19),
(6, 5, 'Endurance', 1, 20, 16),
(7, 6, 'Charisme', 1, 20, 14);

-- Catégories de marqueurs
INSERT INTO Category (id_category, label, default_icon, default_color) VALUES
(1, 'Point d’intérêt', 'star.png', '#FFD700'),
(2, 'Danger', 'skull.png', '#FF0000'),
(3, 'Ressource', 'gem.png', '#00FF00'),
(4, 'Zone neutre', 'circle.png', '#808080');

-- Marqueurs de carte
INSERT INTO Markers (id_marker, id_map, id_category, maker_name, icon, color, coord_x, coord_y, descritpion) VALUES
(1, 1, 1, 'Ancien Autel', 'altar.png', '#FFD700', 9.8, 24.5, 'Autel mystique entouré d’arbres.'),
(2, 1, 2, 'Camp des bandits', 'skull.png', '#FF0000', 13.3, 22.1, 'Zone à éviter pour les aventuriers.'),
(3, 2, 3, 'Oasis', 'gem.png', '#00FF00', 6.1, 18.5, 'Source d’eau rare et précieuse.'),
(4, 3, 4, 'Place centrale', 'circle.png', '#808080', 10.2, 10.2, 'Zone de repos pour les voyageurs.'),
(5, 4, 2, 'Tour de glace', 'skull.png', '#00FFFF', 15.0, 20.0, 'Forteresse ennemie entourée de blizzards.');


-- Tests de la base de donnée --

-- Test d'insertion d'un nouvel utilisateur avec email et username uniques
INSERT INTO Users (id_user, mail, username, password)
VALUES (9, 'test@email.com', 'Testeur', 'hashed_password_test');

-- Test d'ajout d'un contact relié à cet utilisateur
INSERT INTO Contacts (id_contact, username, subjects, message, submitted_at)
VALUES (8, 'Testeur', 'Test', 'Vérification du système.', '2025-11-06 12:02:00');

-- Test d'ajout d'une nouvelle catégorie
INSERT INTO Category (id_category, label, default_icon, default_color) 
VALUES (5, 'Test Zone', 'test_icon.png', '#123456');

-- Vérifier que tous les usernames des contacts existent dans Users
SELECT c.username
FROM Contacts c
LEFT JOIN Users u ON c.username = u.username
WHERE u.username IS NULL;

-- Liste de tous les personnages avec leur utilisateur et leur carte
SELECT ch.name, u.username, m.map_name
FROM Characters ch
JOIN Users u ON ch.id_user = u.id_user
JOIN Maps m ON ch.id_map = m.id_map;

-- Vérifier qu'aucune entrée de Player_Lists ne fait référence à un utilisateur inexistant
SELECT pl.id_player
FROM Player_Lists pl
LEFT JOIN Users u ON pl.id_player = u.id_user
WHERE u.id_user IS NULL;

-- Supprimer le contact test
DELETE FROM Contacts WHERE id_contact = 8;

-- Suppression sécurisée de l'utilisateur test
DELETE FROM Users WHERE id_user = 9;

-- Suppression sécurisée d’une catégorie non utilisée
DELETE FROM Category WHERE id_category = 5;

-- Vérifier que tous les contacts pointent vers un utilisateur existant
SELECT c.* FROM Contacts c 
LEFT JOIN Users u ON c.username = u.username 
WHERE u.username IS NULL;

-- Vérifier que tous les marqueurs référencent une catégorie existante
SELECT m.* FROM Markers m
LEFT JOIN Category c ON m.id_category = c.id_category
WHERE c.id_category IS NULL;
