export class MarkerGroup {
  static idCounter = 0;

  #id;
  #markersList = [];

  get markersList() {
    return this.#markersList;
  }

  constructor() {
    this.#id = MarkerGroup.idCounter++;
  }

  addMarker(markerClass) {
    markerClass.marker.on('destroy', () => {
      this.deleteMarker(markerClass);
    });

    this.#markersList.push(markerClass);
  }

  deleteMarker(marker) {
    const index = this.#markersList.indexOf(marker);
    if (index !== -1) this.#markersList.splice(index, 1);
  }
}