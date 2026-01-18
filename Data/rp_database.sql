DROP DATABASE IF EXISTS rp_database;
CREATE DATABASE rp_database CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE rp_database;

-- =========================
-- TABLE USERS
-- =========================
CREATE TABLE Users (
    id_user INT AUTO_INCREMENT PRIMARY KEY,
    mail VARCHAR(100) NOT NULL UNIQUE,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

-- =========================
-- TABLE GAMES
-- =========================
CREATE TABLE Games (
    id_game INT AUTO_INCREMENT PRIMARY KEY,
    id_mj INT NOT NULL,
    game_name VARCHAR(50),
    password VARCHAR(50),
    log VARCHAR(100),
    FOREIGN KEY (id_mj) REFERENCES Users(id_user)
);

-- =========================
-- TABLE CATEGORY
-- =========================
CREATE TABLE Category (
    id_category INT AUTO_INCREMENT PRIMARY KEY,
    label VARCHAR(50) NOT NULL UNIQUE,
    default_icon VARCHAR(50) NOT NULL,
    default_color VARCHAR(8) NOT NULL
);

-- =========================
-- TABLE MAPS
-- =========================
CREATE TABLE Maps (
    id_map INT AUTO_INCREMENT PRIMARY KEY,
    map_name VARCHAR(100),
    file_location VARCHAR(150) NOT NULL UNIQUE,
    id_game INT NOT NULL,
    FOREIGN KEY (id_game) REFERENCES Games(id_game)
);

-- =========================
-- TABLE PLAYER_LISTS
-- =========================
CREATE TABLE Player_Lists (
    id_list INT AUTO_INCREMENT PRIMARY KEY,
    id_game INT NOT NULL,
    id_player INT NOT NULL,
    last_connection DATETIME NOT NULL,
    FOREIGN KEY (id_game) REFERENCES Games(id_game),
    FOREIGN KEY (id_player) REFERENCES Users(id_user),
    UNIQUE (id_game, id_player)
);

-- =========================
-- TABLE CHARACTERS
-- =========================
CREATE TABLE Characters (
    id_character INT AUTO_INCREMENT PRIMARY KEY,
    id_map INT NOT NULL,
    id_user INT NOT NULL,
    name VARCHAR(50) NOT NULL,
    illustration VARCHAR(100),
    coord_x FLOAT NOT NULL,
    coord_y FLOAT NOT NULL,
    description VARCHAR(250),
    FOREIGN KEY (id_map) REFERENCES Maps(id_map),
    FOREIGN KEY (id_user) REFERENCES Users(id_user)
);

-- =========================
-- TABLE STATISTICS
-- =========================
CREATE TABLE Statistics (
    id_stat INT AUTO_INCREMENT PRIMARY KEY,
    id_character INT NOT NULL,
    nom_stat VARCHAR(50) NOT NULL,
    val_min INT NOT NULL,
    val_max INT NOT NULL,
    val_actuel INT NOT NULL,
    FOREIGN KEY (id_character) REFERENCES Characters(id_character)
);

-- =========================
-- TABLE CONTACTS
-- =========================
CREATE TABLE Contacts (
    id_contact INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    subjects VARCHAR(100) NOT NULL,
    message VARCHAR(500) NOT NULL,
    submitted_at DATETIME,
    FOREIGN KEY (username) REFERENCES Users(username)
);

-- =========================
-- TABLE MARKERS
-- =========================
CREATE TABLE Markers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_marker VARCHAR(64) NOT NULL UNIQUE,
    id_map INT NOT NULL,
    title VARCHAR(250),
    subtitle VARCHAR(250),
    description VARCHAR(250),
    color VARCHAR(50) NOT NULL,
    icon_id VARCHAR(50) NOT NULL,
    coord_x DOUBLE NOT NULL,
    coord_y DOUBLE NOT NULL,
    FOREIGN KEY (id_map) REFERENCES Maps(id_map)
);

-- ======================================================
-- DONNÉES DE TEST
-- ======================================================

-- USERS
INSERT INTO Users (mail, username, password) VALUES
('explorer@email.com', 'ExplorerX', 'hashed_password_1'),
('healer@email.com', 'HealerMoon', 'hashed_password_2'),
('warrior@email.com', 'SteelBlade', 'hashed_password_3'),
('strategist@email.com', 'MindMaster', 'hashed_password_4');

-- GAMES
INSERT INTO Games (id_mj, game_name, password, log) VALUES
(1, 'Campagne Forêt', 'gamepass1', 'log_game_1.txt'),
(2, 'Désert Maudit', 'gamepass2', 'log_game_2.txt'),
(3, 'Cité Perdue', NULL, 'log_game_3.txt'),
(1, 'Forteresse de Glace', 'secretpass', 'log_game_4.txt');

-- MAPS
INSERT INTO Maps (map_name, file_location, id_game) VALUES
('Forêt Enchantée', '/maps/forest_enchanted.map', 1),
('Désert Maudit', '/maps/desert_cursed.map', 2),
('Cité Perdue', '/maps/lost_city.map', 3),
('Forteresse de Glace', '/maps/ice_fortress.map', 4);

-- PLAYER LISTS
INSERT INTO Player_Lists (id_game, id_player, last_connection) VALUES
(1, 2, '2025-12-01 18:30:00'),
(1, 3, '2025-11-20 21:15:00'),
(2, 3, '2025-11-18 14:05:00'),
(3, 2, '2025-11-10 09:45:00'),
(2, 1, '2025-11-05 16:20:00'),
(3, 4, '2025-10-30 11:10:00'),
(4, 3, '2025-10-25 22:00:00'),
(4, 4, '2025-10-22 08:55:00');


-- CHARACTERS
INSERT INTO Characters (id_map, id_user, name, illustration, coord_x, coord_y, description) VALUES
(1, 2, 'Elandor', 'elf.png', 10.5, 23.1, 'Archer agile maîtrisant la forêt'),
(1, 3, 'Ragnar', 'warrior.png', 12.0, 20.7, 'Guerrier robuste venu du nord'),
(2, 1, 'Sahir', 'explorer.png', 5.8, 15.2, 'Voyageur du désert'),
(3, 2, 'Lunara', 'healer.png', 8.4, 9.9, 'Guérisseuse mystique'),
(4, 3, 'Kael', 'knight.png', 14.2, 19.5, 'Chevalier de glace'),
(4, 4, 'Miraq', 'mage.png', 13.7, 17.6, 'Mage stratège');

-- STATISTICS
INSERT INTO Statistics (id_character, nom_stat, val_min, val_max, val_actuel) VALUES
(1, 'Force', 1, 20, 13),
(1, 'Agilité', 1, 20, 17),
(2, 'Force', 1, 20, 18),
(3, 'Intelligence', 1, 20, 15),
(4, 'Sagesse', 1, 20, 19),
(5, 'Endurance', 1, 20, 16),
(6, 'Charisme', 1, 20, 14);

-- CATEGORY
INSERT INTO Category (label, default_icon, default_color) VALUES
('Point d’intérêt', 'star.png', '#FFD700'),
('Danger', 'skull.png', '#FF0000'),
('Ressource', 'gem.png', '#00FF00'),
('Zone neutre', 'circle.png', '#808080');

