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

  constructor(map, lat, lng, markerMapIcon) {
    const marker = L.marker([lat, lng], {icon: L.divIcon({
        className: "marker-divIcon",
        html: markerMapIcon,
        iconAnchor: [20, 40],
        popupAnchor: [0, -45],
        iconSize: [40, 40]
      })}).addTo(map);

    this.#id = Marker.idCounter++;
    this.#marker = marker;
  }

  delete() {
    this.#marker.remove();
    this.#marker.fire('destroy');
  }
}