import { map } from "../map.js";

import { MarkerGroup } from "../MarkersGroup.js";
import { PopupMarker } from "../Markers/Popup.js";

import { clickedVisual } from "./Functions.js"

const markerGroup = new MarkerGroup();

const markerDiv = document.getElementById('markers');

const markerToolbarBtn = markerDiv.querySelector('.marker-btn');
const markersDropdown = markerDiv.querySelector('.dropdown');

markerToolbarBtn.addEventListener('click', () => {
  if (markersDropdown.classList.contains('dropdown-Show')) {
    markersDropdown.classList.remove('dropdown-Show');
    markerToolbarController.desactivate();
  } else {
    markersDropdown.classList.add('dropdown-Show');
  }
});

const addMarkerBtn = markerDiv.querySelector('.add-marker');
const addMarkerIcon = addMarkerBtn.querySelector('.add-icon');

const moveMarkerBtn = markerDiv.querySelector('.move-marker');
const moveMarkerIcon = moveMarkerBtn.querySelector('.move-icon');

const markerToolbarController = {
  activeAction: null,
  listeners: [],

  activate(action) {
    if (this.activeAction) this.desactivate();

    switch (action) {
      case "placing":
        this.activeAction = "placing";
        clickedVisual(addMarkerIcon);
        map.getContainer().style.cursor = 'crosshair';

        const markerHandler = (e) => {
          markerGroup.addMarker(new PopupMarker(map, e.latlng.lat, e.latlng.lng));
          this.desactivate();
        };

        map.on('click', markerHandler);
        this.listeners.push(() => map.off('click', markerHandler))
        break;

      case "move":
        this.activeAction = "move";
        clickedVisual(moveMarkerIcon);
        markerGroup.markersList.forEach(m => m.marker.dragging.enable());
        break;

      default:
        break;
    }
  },

  desactivate() {
    if (this.activeAction === "placing") {
      clickedVisual(addMarkerIcon);
      map.getContainer().style.cursor = '';
    }
    if (this.activeAction === "move") {
      clickedVisual(moveMarkerIcon);
      markerGroup.markersList.forEach(m => m.marker.dragging.disable());
    }

    this.listeners.forEach(remove => remove());
    this.listeners = [];
    this.activeAction = null;
  }
};

addMarkerBtn.addEventListener('click', () => {
  if (markerToolbarController.activeAction === "placing") {
    markerToolbarController.desactivate();
  } else {
    markerToolbarController.activate("placing");
  }
});

moveMarkerBtn.addEventListener('click', () => {
  if (markerToolbarController.activeAction === "move") {
    markerToolbarController.desactivate();
  } else {
    markerToolbarController.activate("move");
  }
});