let markersData = [];
let markerIdCounter = 0;

const markerBtn = document.getElementById('add-marker-btn');

markerBtn.addEventListener('click', () => {
  // Affiche une indication visuelle si besoin
  map.getContainer().style.cursor = 'crosshair';

  // Ajoute un écouteur temporaire pour le prochain clic sur la carte
  function onMapClick(e) {
    addMarker(e.latlng.lat, e.latlng.lng);
    map.getContainer().style.cursor = ''; // Restaure le curseur
  }
  map.once('click', onMapClick);
});

function addMarker(lat, lng, title='Hi, my name is...', desc='what ? who ? chka-chka...') {
  const id = markerIdCounter++;
  const marker = L.marker([lat, lng]).addTo(map);

  // Stocker les données dans la liste avec l'objet marker
  markersData.push({ id, marker, isLocked: false, title, desc });
  marker.bindPopup('', { closeOnClick: false });

  marker.on('popupopen', (e) => {
    e.popup.setContent(getPopupContent(markersData.findIndex(m => m.id === id)));
  });

  return id;
}