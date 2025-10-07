import { map } from "./map.js";
import { MarkerGroup } from "./MarkersGroup.js";
import { PopupMarker } from "./Markers/Popup.js";

const markerGroup = new MarkerGroup();

let toolbar = {
  markers: {
    div: document.getElementById('markers'),
    isMove: false
  }
};

function draggable() {
  toolbar.markers.isMove = !toolbar.markers.isMove;

  for (let i = 0; i < markerGroup.markersList.length; ++i) {
    if (toolbar.markers.isMove) {
      markerGroup.markersList[i].marker.dragging.enable();
    } else {
      markerGroup.markersList[i].marker.dragging.disable();
    }
  }
}

const markerToolbarBtn = toolbar.markers.div.querySelector('.marker-btn');
const markersDropdown = toolbar.markers.div.querySelector('.dropdown');

markerToolbarBtn.addEventListener('click', () => {
  if (toolbar.markers.isMove) draggable();

  if (markersDropdown.classList.contains('dropdown-Show')) {
    markersDropdown.classList.remove('dropdown-Show');
  } else {
    markersDropdown.classList.add('dropdown-Show');
  }
});

const addMarkerBtn = markersDropdown.querySelector('.add-marker');
addMarkerBtn.addEventListener('click', () => {
  if (toolbar.markers.isMove) draggable();

  map.getContainer().style.cursor = 'crosshair';

  map.once('click', (e) => {
    const marker = new PopupMarker(map, e.latlng.lat, e.latlng.lng);
    markerGroup.addMarker(marker);
    map.getContainer().style.cursor = '';
  });
});

const moveMarkerBtn = markersDropdown.querySelector('.move-marker');
moveMarkerBtn.addEventListener('click', () => {
  draggable();
});