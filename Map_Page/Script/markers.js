let markersData = [];
let markerIdCounter = 0;

const markerBtn = document.getElementById('add-marker-btn');
markerBtn.addEventListener('click', () => {
  // Affiche une indication visuelle si besoin
  map.getContainer().style.cursor = 'crosshair';

  // Ajoute un écouteur temporaire pour le prochain clic sur la carte
  function onMapClick(e) {
    addMarker(e.latlng.lat, e.latlng.lng, 'Nouveau Lieu', 'Description...');
    map.off('click', onMapClick); // Retire l'écouteur après le clic
    map.getContainer().style.cursor = ''; // Restaure le curseur
  }
  map.on('click', onMapClick);
});

function addMarker(lat, lng, title = '', desc = '') {
  const id = markerIdCounter++;
  const marker = L.marker([lat, lng]).addTo(map);
  console.log(marker);

  // Stocker les données dans la liste avec l'objet marker
  markersData.push({ id, marker, lat, lng, title, desc });

  // Contenu popup avec Alpine.js passé depuis les données actuelles
  const popupContent = createPopupContent(id);
  marker.bindPopup(popupContent, { content: "test", closeOnClick: false });

  marker.on('popupopen', (e) => {
    Alpine.initTree(e.popup.getElement());
  });

  return id;
}