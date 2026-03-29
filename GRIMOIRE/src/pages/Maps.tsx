import 'leaflet/dist/leaflet.css';
import '@components/Map/maps.css';

import type { MarkerData } from '@data/Maps/Types';

import React from 'react';
import L from 'leaflet';

import { MapContainer } from 'react-leaflet';

import { Overlay } from '@components/Map/Overlay.tsx';
import { MarkerLayer } from '@components/Map/Markers/MarkerLayer';

export function Maps() {

    const [markers, setMarkers] = React.useState<MarkerData[]>([]);

    return (
        <MapContainer 
            zoom={1} 
            crs={L.CRS.Simple}
            maxBoundsViscosity={1}
            style={{ height: '100dvh', width: '100dvw' }}
        >
            <Overlay setMarkers={setMarkers} />
            <MarkerLayer markers={markers} />
        </MapContainer>
    )
}