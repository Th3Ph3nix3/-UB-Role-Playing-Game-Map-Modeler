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
    image_data LONGTEXT NULL,
    image_type VARCHAR(50) NULL,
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
-- TABLE CONTACTS
-- =========================
CREATE TABLE Contacts (
    id_contact INT AUTO_INCREMENT PRIMARY KEY,
    mail VARCHAR(50) NOT NULL,
    subjects VARCHAR(100) NOT NULL,
    message VARCHAR(500) NOT NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================
-- TABLE MARKERS
-- =========================
CREATE TABLE Markers (
    id INT AUTO_INCREMENT PRIMARY KEY,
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

