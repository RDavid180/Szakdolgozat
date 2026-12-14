CREATE DATABASE Vegyeskaland_webshop
CHARACTER SET UTF8
COLLATE utf8_hungarian_ci

USE Vegyeskaland_webshop;

CREATE TABLE felhasznalok (
	id INT AUTO_INCREMENT PRIMARY KEY,
    vezeteknev VARCHAR (100),
    keresztnev VARCHAR (100),
	felhasznalonev VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(150) NOT NULL UNIQUE,
    jelszo VARCHAR(255) NOT NULL,
    telefonszam VARCHAR(20) NOT NULL,
    szerepkor ENUM(
        'vendeg',
        'felhasznalo',
        'admin',
        'szuperadmin'
        ) NOT NULL DEFAULT 'felhasznalo',
    letrehozva DATETIME DEFAULT CURRENT_TIMESTAMP,
    aktiv TINYINT(1) NOT NULL DEFAULT 1
);

CREATE TABLE kategoriak(
	id INT AUTO_INCREMENT PRIMARY KEY,
    kategoria_neve VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE termekek(
    id INT AUTO_INCREMENT PRIMARY KEY,
    termek_neve VARCHAR (120) NOT NULL,
    leiras TEXT,
    ar DECIMAL (16,2),
    keszleten INT NOT NULL DEFAULT 0,
    kategoria_id INT NOT NULL,
    FOREIGN KEY (kategoria_id) REFERENCES kategoriak(id)
);

CREATE TABLE rendelesek(
    id INT AUTO_INCREMENT PRIMARY KEY,
    megrendeles_szama VARCHAR(50) NOT NULL UNIQUE,
    megrendeles_ideje DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    felhasznalo_id INT NOT NULL,  
    FOREIGN KEY (felhasznalo_id) REFERENCES felhasznalok(id)
);

CREATE TABLE rendeles_tetelek(
    id INT AUTO_INCREMENT PRIMARY KEY,
    rendeles_id INT NOT NULL,
    termek_id INT NOT NULL,
    mennyiseg INT NOT NULL DEFAULT 1,
    egysegar DECIMAL(16,2) NOT NULL,
    UNIQUE(rendeles_id, termek_id),
    FOREIGN KEY (rendeles_id) REFERENCES rendelesek(id),
    FOREIGN KEY (termek_id) REFERENCES termekek(id)
);
