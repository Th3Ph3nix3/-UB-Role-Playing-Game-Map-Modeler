import 'leaflet/dist/leaflet.css';
import './maps.css'

import { ImageOverlay, MapContainer } from 'react-leaflet';
import L from 'leaflet';

function Maps() {
    const img = new Image();
    img.src = '/Knight_Planisphere.png';

    const bounds = new L.LatLngBounds([0, 0], [img.naturalHeight, img.naturalWidth]);
    const maxBounds = new L.LatLng(img.naturalHeight / 2, img.naturalWidth / 2);

    return (    
        <>
            <MapContainer maxBounds={bounds} center={maxBounds} zoom={1} crs={L.CRS.Simple}>
                <ImageOverlay url={img.src} bounds={bounds} />
            </MapContainer>
        </>
    )
}

export default Maps;