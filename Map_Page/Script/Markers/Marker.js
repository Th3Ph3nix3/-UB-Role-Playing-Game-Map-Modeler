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
    const marker = L.marker([lat, lng], {icon: L.divIcon({
        className: "marker-divIcon",
        html: L.Util.template(markerMapIcon, markerMapIconSettings),
        iconAnchor: [25, 45],
        popupAnchor: [0, -45],
        iconSize: [50, 50]
      })}).addTo(map);

    this.#id = Marker.idCounter++;
    this.#marker = marker;
  }

  delete() {
    this.#marker.remove();
    this.#marker.fire('destroy');
  }
}

const markerMapIconSettings = {
  fillColor: "#FF3008"
}

const markerMapIcon = `
  <svg class="icon marker-map-icon" viewBox="0 0 1500 1500" fill="{fillColor}">
    <path d="M749.81,116.37c-200.31,0-362.65,168.3-362.65,375.96,0,63.87,15.11,123.71,42.23,176.33,18.21,35.35,320.41,714.97,320.41,714.97,0,0,302.59-679.62,320.8-714.97,27.12-52.62,42.23-112.47,42.23-176.33,0-207.66-162.34-375.96-363.04-375.96ZM749.81,668.66c-93.76,0-169.7-78.73-169.7-176.33s75.94-175.93,169.7-175.93,170.09,78.73,170.09,175.93-75.94,176.33-170.09,176.33Z"/>
  </svg>
`;