import { map } from '../map.js';

export class Marker {
  static idCounter = 0;

  #id;
  #marker;

  get id() {
    return this.#id;
  }

  get marker() {
    return this.#marker;
  }

  constructor(map, lat, lng) {
    const marker = L.marker([lat, lng]).addTo(map);

    this.#id = Marker.idCounter++;
    this.#marker = marker;
  }

  delete() {
    this.#marker.remove();
    this.#marker.fire('destroy');
  }

  move() {
    return new Promise (resolve => {
      map.getContainer().style.cursor = 'crosshair';
  
      map.once('click', (e) => {
        this.#marker.setLatLng(e.latlng);
        map.getContainer().style.cursor = '';
        resolve();
      });
    });
  }
}