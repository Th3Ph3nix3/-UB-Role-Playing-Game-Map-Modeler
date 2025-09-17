const markersData = [];
let markerIdCounter = 0;

const markerBtn = document.getElementById('add-marker-btn');

markerBtn.addEventListener('click', () => {
  map.getContainer().style.cursor = 'crosshair';

  function onMapClick(e) {
    addMarker(e.latlng.lat, e.latlng.lng);
    map.getContainer().style.cursor = '';
  }
  map.once('click', onMapClick);
});

function addMarker(lat, lng, title='Hi, my name is...') {
  const id = markerIdCounter++;
  const marker = L.marker([lat, lng]).addTo(map);

  markersData.push({ id, marker, title, descList: [] });
  marker.bindPopup('', { closeOnClick: false, className: 'marker-popup-' + id });

  marker.on('popupopen', (e) => {
    markerPopup_setRead(id, e.popup);
  });

  return id;
}