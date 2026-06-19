import 'leaflet/dist/leaflet.css';

import L from 'leaflet';

import { MapContainer } from 'react-leaflet';

import { Overlay } from '@components/Map/Overlay.tsx';
import { LeftOverlay } from '@components/Map/LeftOverlay/LeftOverlay';
import { RightOverlay } from '@components/Map/RightOverlay/RightOverlay';
import { MarkersOverlay } from '@components/Map/MarkerOverlay/MarkersOverlay';
import { MapLogic } from '@components/Map/MapLogic';

export function Maps() {

    return (
        <MapContainer 
            zoom={ 1 } 
            crs={ L.CRS.Simple }
            maxBoundsViscosity={ 1 }
            style={{ height: '100dvh', width: '100dvw' }}
        >
            <Overlay>
                <LeftOverlay />
                <RightOverlay />
            </Overlay>

            <MarkersOverlay />

            <MapLogic />
            
        </MapContainer>
    )
}

export default Maps;