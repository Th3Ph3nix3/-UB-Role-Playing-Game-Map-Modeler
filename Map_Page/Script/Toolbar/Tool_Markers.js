import { map } from "../map.js";

import { MarkerGroup } from "../MarkersGroup.js";
import { PopupMarker } from "../Markers/Popup.js";

import { clickedVisual } from "./Functions.js"

import { icons } from "./Icon.js";



const markerGroup = new MarkerGroup();

const markerDiv = document.getElementById('markers');

const markerToolbarBtn = markerDiv.querySelector('.marker-btn');
const markersDropdown = markerDiv.querySelector('.tool-dropdown');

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

        markerIconsController.open();

        map.getContainer().style.cursor = 'crosshair';

        const markerHandler = (e) => {
          markerGroup.addMarker(new PopupMarker(map, e.latlng.lat, e.latlng.lng, markerIconsController.icon));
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
      markerIconsController.close();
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



const iconDropdown = markerDiv.querySelector('.icon-dropdown');
const colorPicker = markerDiv.querySelector('.color-picker');

const basicIcon = iconDropdown.querySelector('.basic-icon');
const interIcon = iconDropdown.querySelector('.inter-icon');
const exclamIcon = iconDropdown.querySelector('.exclam-icon');
const shieldIcon = iconDropdown.querySelector('.shield-icon');
const swordIcon = iconDropdown.querySelector('.sword-icon');

const markerIconsController = {
  selectedIcon: basicIcon,
  icon: icons.basicMarkerIcon,
  selectedColor: "#403636",

  open() {
    iconDropdown.classList.add('dropdown-Show');

    clickedVisual(this.selectedIcon);
  },

  close() {
    iconDropdown.classList.remove('dropdown-Show');
    setTimeout(() => {
      clickedVisual(this.selectedIcon)
      this.selectedIcon = basicIcon;
      this.icon = icons.basicMarkerIcon;
    }, 200);
  },

  changeIcon(iconName) {
    clickedVisual(this.selectedIcon);

    switch (iconName) {
      case "basic":
        this.selectedIcon = basicIcon;
        this.icon = icons.basicMarkerIcon;
        break;

      case "inter":
        this.selectedIcon = interIcon;
        this.icon = icons.interMarkerIcon;
        break;

      case "exclam":
        this.selectedIcon = exclamIcon;
        this.icon = icons.exclamMarkerIcon;
        break;

      case "shield":
        this.selectedIcon = shieldIcon;
        this.icon = icons.shieldMarkerIcon;
        break;

      case "sword":
        this.selectedIcon = swordIcon;
        this.icon = icons.swordMarkerIcon;
        break;
      
      default:
        break;
    }

    clickedVisual(this.selectedIcon);
  }
};

iconDropdown.addEventListener('click', (e) => {
  if (e.target.closest('.basic-btn')) {
    markerIconsController.changeIcon("basic");
  } else if (e.target.closest('.inter-btn')) {
    markerIconsController.changeIcon("inter");
  } else if (e.target.closest('.exclam-btn')) {
    markerIconsController.changeIcon("exclam");
  } else if (e.target.closest('.shield-btn')) {
    markerIconsController.changeIcon("shield");
  } else if (e.target.closest('.sword-btn')) {
    markerIconsController.changeIcon("sword");
  }
});