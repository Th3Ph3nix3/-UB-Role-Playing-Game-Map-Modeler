<?php

require_once __DIR__ . '/Response.php';

/**
 * Helper de validation des données entrantes
 *
 * Chaque règle est un tableau associatif :
 * [
 *   'type'     => 'string' | 'int' | 'float' | 'email' | 'bool',
 *   'required' => true | false,
 *   'min'      => int|float,   // longueur min (string) ou valeur min (int/float)
 *   'max'      => int|float,   // longueur max (string) ou valeur max (int/float)
 *   'allowed'  => [...],       // liste de valeurs autorisées
 * ]
 *
 * Utilisation :
 *   Validator::validate($data, $schema);
 *   // Renvoie une réponse 422 avec les erreurs si invalide, sinon retourne les données nettoyées.
 */
class Validator
{
    /**
     * Valide $data contre $schema.
     * Arrête et envoie une réponse 422 si des erreurs sont trouvées.
     * Retourne les données nettoyées (uniquement les champs déclarés dans le schéma) si tout est valide.
     *
     * @param array $data   Données brutes de la requête
     * @param array $schema Schéma de validation
     * @return array        Données filtrées et validées
     */
    public static function validate(array $data, array $schema): array
    {
        $errors = [];
        $clean  = [];

        foreach ($schema as $field => $rules) {
            $required = $rules['required'] ?? false;
            $value    = $data[$field] ?? null;
            $exists   = array_key_exists($field, $data);

            // -- Champ obligatoire absent ou vide -----------------------------
            if ($required && (!$exists || $value === null || $value === '')) {
                $errors[$field] = "Le champ « $field » est obligatoire.";
                continue;
            }

            // -- Champ facultatif absent → on l'ignore -------------------------
            if (!$exists || $value === null || $value === '') {
                continue;
            }

            // -- Validation du type --------------------------------------------
            $type  = $rules['type'] ?? 'string';
            $error = self::checkType($field, $value, $type);

            if ($error) {
                $errors[$field] = $error;
                continue;
            }

            // Cast vers le bon type PHP
            $value = self::cast($value, $type);

            // -- Validation min / max ------------------------------------------
            if (isset($rules['min'])) {
                $error = self::checkMin($field, $value, $type, $rules['min']);
                if ($error) { $errors[$field] = $error; continue; }
            }

            if (isset($rules['max'])) {
                $error = self::checkMax($field, $value, $type, $rules['max']);
                if ($error) { $errors[$field] = $error; continue; }
            }

            // -- Validation liste de valeurs autorisées ------------------------
            if (isset($rules['allowed']) && !in_array($value, $rules['allowed'], true)) {
                $list           = implode(', ', $rules['allowed']);
                $errors[$field] = "La valeur de « $field » doit être parmi : $list.";
                continue;
            }

            $clean[$field] = $value;
        }

        // -- Champs non déclarés dans le schéma (injection de colonnes) --------
        $unknown = array_diff_key($data, $schema);
        foreach (array_keys($unknown) as $field) {
            $errors[$field] = "Le champ « $field » n'est pas autorisé.";
        }

        if (!empty($errors)) {
            http_response_code(422);
            echo json_encode([
                'status'  => 'error',
                'message' => 'Les données envoyées sont invalides.',
                'errors'  => $errors,
            ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
            exit();
        }

        return $clean;
    }

    // -- Vérification de type --------------------------------------------------

    private static function checkType(string $field, $value, string $type): ?string
    {
        switch ($type) {
            case 'int':
                if (!is_numeric($value) || (int) $value != $value) {
                    return "Le champ « $field » doit être un nombre entier.";
                }
                break;

            case 'float':
                if (!is_numeric($value)) {
                    return "Le champ « $field » doit être un nombre décimal.";
                }
                break;

            case 'email':
                if (!filter_var($value, FILTER_VALIDATE_EMAIL)) {
                    return "Le champ « $field » doit être une adresse email valide.";
                }
                break;

            case 'bool':
                if (!in_array($value, [true, false, 0, 1, '0', '1'], true)) {
                    return "Le champ « $field » doit être un booléen (true/false).";
                }
                break;

            case 'string':
                if (!is_string($value) && !is_numeric($value)) {
                    return "Le champ « $field » doit être une chaîne de caractères.";
                }
                break;
        }

        return null;
    }

    // -- Cast vers le bon type PHP ---------------------------------------------

    private static function cast($value, string $type)
    {
        return match ($type) {
            'int'   => (int)   $value,
            'float' => (float) $value,
            'bool'  => (bool)  $value,
            default => (string) $value,
        };
    }

    // -- Vérification min ------------------------------------------------------

    private static function checkMin(string $field, $value, string $type, $min): ?string
    {
        if (in_array($type, ['int', 'float'], true)) {
            if ($value < $min) {
                return "Le champ « $field » doit être supérieur ou égal à $min.";
            }
        } else {
            if (mb_strlen((string) $value) < $min) {
                return "Le champ « $field » doit contenir au moins $min caractère(s).";
            }
        }
        return null;
    }

    // -- Vérification max ------------------------------------------------------

    private static function checkMax(string $field, $value, string $type, $max): ?string
    {
        if (in_array($type, ['int', 'float'], true)) {
            if ($value > $max) {
                return "Le champ « $field » doit être inférieur ou égal à $max.";
            }
        } else {
            if (mb_strlen((string) $value) > $max) {
                return "Le champ « $field » ne doit pas dépasser $max caractère(s).";
            }
        }
        return null;
    }
}