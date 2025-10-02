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
    <script defer type="module" src="Script/map.js"></script>
    <script defer type="module" src="Script/marker.js"></script>
    <script defer type="module" src="Script/popup.js"></script>
    <script defer type="module" src="Script/MarkersGroup.js"></script>

    <!-- Custom CSS -->
    <link rel="stylesheet" href="CSS/style.css">
    <link rel="stylesheet" href="CSS/map.css">
    <link rel="stylesheet" href="CSS/markers.css">
    <link rel="stylesheet" href="CSS/popup.css">
</head>
<body>
    <div id="map"></div>

    <?php include("View/toolbar.php"); ?>
</body>