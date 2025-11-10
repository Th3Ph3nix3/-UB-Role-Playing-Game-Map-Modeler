<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Test-map</title>

    <!-- Leaflet CSS & JS -->
    <link
        rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
        crossorigin=""
    />
    <script
        src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
        integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
        crossorigin=""
    ></script>

    <!-- Custom JS -->
    <script defer type="module" src="Script/main.js"></script>

    <!-- Custom CSS -->
    <link rel="stylesheet" href="CSS/style.css">
    <link rel="stylesheet" href="CSS/map.css" id="style-map">
    <link rel="stylesheet" href="CSS/toolbar.css" id="style-toolbar">
    <link rel="stylesheet" href="CSS/marker.css" id="style-marker">
    <link rel="stylesheet" href="CSS/popup.css" id="style-popup">
    <link rel="stylesheet" href="CSS/icon.css" id="style-icon">
</head>
<body>
    <div id="map"></div>

    <?php require("View/toolbar/toolbar.php"); ?>
</body>