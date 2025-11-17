export let map;

const img = new Image();
img.src = 'images/Knight_Planisphere.png';
img.onload = () => {
    const bounds = [[0,0], [img.naturalHeight, img.naturalWidth]];
    map = L.map('map', {
        crs: L.CRS.Simple, 
        maxBounds: bounds,
        center: [img.naturalHeight/2, img.naturalWidth/2],
        zoom: 1
    });
    L.imageOverlay(img.src, bounds).addTo(map);
};