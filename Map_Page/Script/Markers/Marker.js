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
}