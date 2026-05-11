import 'leaflet/dist/leaflet.css';

import type { MarkerData } from "@data/Maps/MapsTypes";

import React from 'react';
import L from 'leaflet';

import { MapContainer } from 'react-leaflet';

import { useMapHistory } from '@hooks/Maps/useMapHistory';
import { Overlay } from '@components/Map/Overlay.tsx';
import { LeftOverlay } from '@components/Map/LeftOverlay/LeftOverlay';
import { RightOverlay } from '@components/Map/RightOverlay/RightOverlay';
import { MarkerItem } from '@components/Map/Markers/MarkerItem';

export function Maps() {

    /////////////////// MARKERS ///////////////////

    // List of all placed markers data
    const [markers, setMarkers] = React.useState<MarkerData[]>([]);

    /////////////////// HISTORY ///////////////////

    /**
     * Contains methods to interact with the history
     */
    const history = useMapHistory(setMarkers);

    /////////////////// SELECTION ///////////////////

    // Currently selected marker Id
    const [selectedId, setSelectedId] = React.useState<string>('');

    //Tell if all markers should be deactivated or not (only true in marker creation mode)
    const [deactivateAll, setDeactivateAll] = React.useState<boolean>(false);

    /**
     * Handle deactivateAll state and reset the selectedId
     * @param newState New boolean state
     */
    const handleSetDeactivateAll = React.useCallback((newState: React.SetStateAction<boolean>) => {
        setDeactivateAll(newState);
        setSelectedId('');
    }, [])

    // Currently selected marker data
    const selectedMarker = React.useMemo(() => markers.find(marker => marker.id === selectedId), [markers, selectedId]);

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
                    historyMethods={ history }
                    setDeactivateAll={ handleSetDeactivateAll }
                />
            </Overlay>

            {markers.map(marker => (
                <MarkerItem
                    key={ marker.id }
                    marker={ marker }
                    selected={ marker.id === selectedId }
                    deactivated={ deactivateAll }
                    onSelect={ setSelectedId }
                    commit={ history.commit }
                />
            ))}
        </MapContainer>
    )
}