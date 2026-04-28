<?php

/**
 * Helper de chiffrement symétrique AES-256-CBC
 *
 * Stockage en base : "<iv_base64>:<ciphertext_base64>"
 * Le IV (vecteur d'initialisation) est aléatoire à chaque chiffrement,
 * ce qui garantit que deux mots de passe identiques donnent des valeurs
 * différentes en base.
 */
class Cipher
{
    private const ALGO = 'AES-256-CBC';

    // -- Chiffrer --------------------------------------------------------------
    public static function encrypt(string $plaintext): string
    {
        $key = self::key();
        $iv  = random_bytes(openssl_cipher_iv_length(self::ALGO));

        $ciphertext = openssl_encrypt($plaintext, self::ALGO, $key, OPENSSL_RAW_DATA, $iv);

        if ($ciphertext === false) {
            throw new RuntimeException('Échec du chiffrement');
        }

        // On stocke IV + ciphertext encodés en base64, séparés par ":"
        return base64_encode($iv) . ':' . base64_encode($ciphertext);
    }

    // -- Déchiffrer ------------------------------------------------------------
    public static function decrypt(string $stored): string
    {
        $parts = explode(':', $stored, 2);

        if (count($parts) !== 2) {
            throw new InvalidArgumentException('Format de données chiffrées invalide');
        }

        [$ivB64, $ciphertextB64] = $parts;

        $key        = self::key();
        $iv         = base64_decode($ivB64);
        $ciphertext = base64_decode($ciphertextB64);

        $plaintext = openssl_decrypt($ciphertext, self::ALGO, $key, OPENSSL_RAW_DATA, $iv);

        if ($plaintext === false) {
            throw new RuntimeException('Échec du déchiffrement');
        }

        return $plaintext;
    }

    // -- Vérifie si une valeur est déjà chiffrée -------------------------------
    public static function isEncrypted(string $value): bool
    {
        return str_contains($value, ':') && count(explode(':', $value, 2)) === 2;
    }

    // -- Clé secrète -----------------------------------------------------------
    private static function key(): string
    {
        if (!defined('ENCRYPTION_KEY') || empty(ENCRYPTION_KEY)) {
            throw new RuntimeException('ENCRYPTION_KEY non définie');
        }

        // AES-256 attend exactement 32 octets
        return substr(hash('sha256', ENCRYPTION_KEY, true), 0, 32);
    }
}