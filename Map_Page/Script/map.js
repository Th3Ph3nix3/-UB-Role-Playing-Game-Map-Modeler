const img = new Image();
img.src = '../../Knight_Planisphere.png';

const bounds = [[0,0], [img.naturalHeight, img.naturalHeight]];

const map = L.map('map', {
    crs: L.CRS.Simple, 
    maxBounds: bounds,
    center: [img.naturalWidth/2, img.naturalHeight/2],
    zoom: 1
});
const image = L.imageOverlay(img.src,bounds).addTo(map);