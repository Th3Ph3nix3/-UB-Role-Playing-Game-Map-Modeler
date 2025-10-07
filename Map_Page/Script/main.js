import { map } from "./map.js";
import { MarkerGroup } from "./MarkersGroup.js";
import { PopupMarker } from "./Markers/Popup.js";

const markerGroup = new MarkerGroup();

const markers = document.getElementById('markers');


const markerToolbarBtn = markers.querySelector('.marker-btn');
const markersDropdown = markers.querySelector('.dropdown');

markerToolbarBtn.addEventListener('click', () => {
  if (markersDropdown.classList.contains('dropdown-Show')) {
    markersDropdown.classList.remove('dropdown-Show');
  } else {
    markersDropdown.classList.add('dropdown-Show');
  }
});

const addMarkerBtn = markersDropdown.querySelector('.add-marker');
addMarkerBtn.addEventListener('click', () => {
  map.getContainer().style.cursor = 'crosshair';

  map.once('click', (e) => {
    const marker = new PopupMarker(map, e.latlng.lat, e.latlng.lng);
    markerGroup.addMarker(marker);
    map.getContainer().style.cursor = '';
  });
});

const moveMarkerBtn = markersDropdown.querySelector('.move-marker');
moveMarkerBtn.addEventListener('click', () => {
  for (let i = 0; i < markerGroup.markersList.length; ++i) {
    markerGroup.markersList[i].marker.dragging.enable();
  }
});