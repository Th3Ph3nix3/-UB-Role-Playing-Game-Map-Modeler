const markersData = [];
let markerIdCounter = 0;

const markerBtn = document.getElementById('add-marker-btn');

markerBtn.addEventListener('click', () => {
  map.getContainer().style.cursor = 'crosshair';

  map.once('click', (e) => {
    addMarker(e.latlng.lat, e.latlng.lng);
    map.getContainer().style.cursor = '';
  });
});

function addMarker(lat, lng, title='') {
  const id = markerIdCounter++;
  const marker = L.marker([lat, lng]).addTo(map);

  markersData.push({ id, marker, title, descList: [] });
  marker.bindPopup('', { keepInView: true, closeOnClick: false, closeButton: false });

  marker.openPopup();
  markerPopup_setWrite(id, marker.getPopup());

  marker.on('popupopen', (e) => {
    markerPopup_setRead(id, e.popup);
  });

  return id;
}