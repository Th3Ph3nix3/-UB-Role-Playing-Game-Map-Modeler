import { map } from "./map.js";
import { MarkerGroup } from "./MarkersGroup.js";
import { PopupMarker } from "./popup.js";

const markerGroup = new MarkerGroup();

const markerBtn = document.getElementById('add-marker-btn');
markerBtn.addEventListener('click', () => {
  map.getContainer().style.cursor = 'crosshair';

  map.once('click', (e) => {
    const marker = new PopupMarker(map, e.latlng.lat, e.latlng.lng);
    markerGroup.addMarker(marker);
    map.getContainer().style.cursor = '';
  });
});