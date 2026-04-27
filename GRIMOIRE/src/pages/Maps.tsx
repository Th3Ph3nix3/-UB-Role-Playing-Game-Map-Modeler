import 'leaflet/dist/leaflet.css';

import type { MarkerData } from '@data/Maps/MapsTypes';

import React from 'react';
import L from 'leaflet';

import { MapContainer } from 'react-leaflet';

import { Overlay } from '@components/Map/Overlay.tsx';
import { MarkerLayer } from '@components/Map/Markers/MarkerLayer';
import { LeftOverlay } from '@components/Map/LeftOverlay/LeftOverlay';
import { RightOverlay } from '@components/Map/RightOverlay/RightOverlay';

export function Maps() {

    // List of all markers, storing only necessary data to recreate them
    const [markers, setMarkers] = React.useState<MarkerData[]>([]);

    // Currently selected Id, can be put to "deactivated" to deactivate all markers
    const [selectedId, setSelectedId] = React.useState<string>('');

    // Function to easily manage the selectedId state
    const resetSelectedId = React.useCallback(() => setSelectedId(""), [setSelectedId]);
    const deactivateSelectedId = React.useCallback(() => setSelectedId("deactivated"), [setSelectedId]);

    // Currently selected marker data
    const selectedMarker = React.useMemo(
        () => markers.find(marker => marker.id === selectedId),
        [markers, selectedId]
    );


    return (
        <MapContainer 
            zoom={ 1 } 
            crs={ L.CRS.Simple }
            maxBoundsViscosity={ 1 }
            style={{ height: '100dvh', width: '100dvw' }}
        >
            <Overlay>
                <LeftOverlay />
                <RightOverlay
                    selectedMarker={ selectedMarker }
                    setMarkers={ setMarkers }
                    resetSelectedId={ resetSelectedId }
                    deactivateSelectedId={ deactivateSelectedId }
                />
            </Overlay>

            <MarkerLayer 
                markers={ markers }
                selectedId={ selectedId }
                setSelectedId={ setSelectedId }
            />
        </MapContainer>
    )
}