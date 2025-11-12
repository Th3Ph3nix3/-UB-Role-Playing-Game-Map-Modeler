import { map } from "../map.js";

import { MarkerGroup } from "../MarkersGroup.js";
import { PopupMarker } from "../Markers/Popup.js";

import { clickedVisual } from "./Functions.js"

import { icons } from "./Icon.js";
import { initColorPicker } from "./ColorPicker.js";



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
          const marker = L.marker([e.latlng.lat, e.latlng.lng], {icon: L.divIcon({
            className: "marker-divIcon",
            html: (markerIconsController.activeAction == null) ? markerIconsController.icon : L.Util.template(markerIconsController.icon, markerColorController.markerIconParam),
            iconAnchor: [20, 40],
            popupAnchor: [0, -45],
            iconSize: [40, 40]
          })}).addTo(map);

          markerGroup.addMarker(new PopupMarker(marker));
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

    if (markerIconsController.activeAction) setTimeout(() => markerIconsController.deactivate(), 200);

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

const paletteBtn = markerDiv.querySelector('.choose-color-btn');
const paletteIcon = paletteBtn.querySelector('.palette-icon');

const displayedIcons = {
  basicIcon: iconDropdown.querySelector('.basic-icon'),
  interIcon: iconDropdown.querySelector('.inter-icon'),
  exclamIcon: iconDropdown.querySelector('.exclam-icon'),
  shieldIcon: iconDropdown.querySelector('.shield-icon'),
  swordIcon: iconDropdown.querySelector('.sword-icon'),
};

const markerIconsController = {
  activeAction: null,

  selectedIcon: displayedIcons.basicIcon,
  icon: icons.basicMarkerIcon,

  open() {
    iconDropdown.classList.add('dropdown-Show');
    clickedVisual(this.selectedIcon);
  },

  close() {
    iconDropdown.classList.remove('dropdown-Show');
    setTimeout(() => {
      clickedVisual(this.selectedIcon)
      this.selectedIcon = displayedIcons.basicIcon;
      this.icon = icons.basicMarkerIcon;
    }, 200);
  },

  changeIcon(iconName) {
    clickedVisual(this.selectedIcon);

    switch (iconName) {
      case "basic":
        this.selectedIcon = displayedIcons.basicIcon;
        this.icon = icons.basicMarkerIcon;
        break;

      case "inter":
        this.selectedIcon = displayedIcons.interIcon;
        this.icon = icons.interMarkerIcon;
        break;

      case "exclam":
        this.selectedIcon = displayedIcons.exclamIcon;
        this.icon = icons.exclamMarkerIcon;
        break;

      case "shield":
        this.selectedIcon = displayedIcons.shieldIcon;
        this.icon = icons.shieldMarkerIcon;
        break;

      case "sword":
        this.selectedIcon = displayedIcons.swordIcon;
        this.icon = icons.swordMarkerIcon;
        break;
      
      default:
        break;
    }

    clickedVisual(this.selectedIcon);
  },

  activate(action) {
    if (this.activeAction) this.deactivate();

    switch (action) {
      case "color":
        this.activeAction = "color";

        Object.values(displayedIcons).forEach(element => {
          element.classList.add('active-color');
        });

        markerColorController.open();
        break;
      
      default:
        break;
    }
  },

  deactivate() {
    if (this.activeAction === "color") {

      Object.values(displayedIcons).forEach(element => {
        element.classList.remove('active-color');
      });

      markerColorController.close();
    }

    this.activeAction = null;
  }
};

iconDropdown.addEventListener('click', (e) => {
  if (e.target.closest('.basic-btn')) {
    markerIconsController.changeIcon("basic");
  } 
  else if (e.target.closest('.inter-btn')) {
    markerIconsController.changeIcon("inter");
  } 
  else if (e.target.closest('.exclam-btn')) {
    markerIconsController.changeIcon("exclam");
  } 
  else if (e.target.closest('.shield-btn')) {
    markerIconsController.changeIcon("shield");
  } 
  else if (e.target.closest('.sword-btn')) {
    markerIconsController.changeIcon("sword");
  } 
  else if (e.target.closest('.choose-color-btn')) {
    if (markerIconsController.activeAction === "color") {
      markerIconsController.deactivate();
    } else {
      markerIconsController.activate("color");
    }
  }
});

const colorDropdown = markerDiv.querySelector('.color-dropdown');
const colorPicker = colorDropdown.querySelector('.color-picker');

const markerColorController = {
  activeColorClasses: document.getElementById('style-icon').sheet.cssRules,

  selectedPalette: null,
  numOfPalette: 0,
  markerIconParam : {
    fillColor: null
  },

  open() {
    colorDropdown.classList.add('dropdown-Show');
    clickedVisual(paletteIcon);
  },

  close() {
    colorDropdown.classList.remove('dropdown-Show');
    clickedVisual(paletteIcon);
  },

  setColor(rgb) {
    this.activeColorClasses[11].style.color = rgb;
    this.markerIconParam.fillColor = rgb;
  },

  setSelectedPalette(palette) {
    if (this.selectedPalette !== null)
        this.selectedPalette.classList.remove('selected-palette');
    
    if (palette !== null) {
      palette.classList.add('selected-palette');
      this.selectedPalette = palette;

      this.setColor(palette.style.backgroundColor);
    }
  }
};

const canvas = markerDiv.querySelector('.color-canvas');
initColorPicker(canvas);

colorPicker.addEventListener('click', (e) => {
  if (e.target.closest('.color-canvas')) {
    markerColorController.setSelectedPalette(null);

    const imgData = canvas.getContext('2d').getImageData((e.offsetX / canvas.clientWidth) * canvas.width, (e.offsetY / canvas.clientHeight) * canvas.height, 1, 1)
    const rgba = imgData.data;

    markerColorController.setColor(`rgb(${rgba[0]}, ${rgba[1]}, ${rgba[2]})`);

    const color = "rgba(" + rgba[0] + ", " + rgba[1] + ", " + rgba[2] + ", " + rgba[3] + ")";
    console.log("%c" + color, "color:" + color)
  }
  else if (e.target.closest('.add-palette-btn')) {
    const newPalette = document.createElement('button');
    newPalette.classList.add('markers', 'palette');
    newPalette.style.backgroundColor = markerColorController.activeColorClasses[11].style.color;

    colorPicker.insertAdjacentElement('beforeend', newPalette);
  }
  else if (e.target.closest('.del-palette-btn')) {
    if (markerColorController.selectedPalette !== null) {
      markerColorController.selectedPalette.remove();
      markerColorController.selectedPalette = null;
    }
  }
  else if (e.target.closest('.palette')) {
    const palette = e.target.closest('.palette');
    if (palette) {
      markerColorController.setSelectedPalette(palette);      
    }
  }
});