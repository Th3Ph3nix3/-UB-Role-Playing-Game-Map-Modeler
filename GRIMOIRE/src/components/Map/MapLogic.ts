import React from 'react';
import L from 'leaflet';

import { useMap } from 'react-leaflet';

import useMapStore from './Stores/useMapStore';
import useMarkerStore from './Stores/useMarkerStore';
import type { MapsChangeEvent, MapSnapshot, MarkersChangeEvent } from '@data/Maps/MapsTypes';

export function MapLogic() {

    //#region ------------- HOOK & STORE -------------

    const map = useMap();

    const getSelectedMap = useMapStore(state => state.getSelectedMap);
    const loadMaps = useMapStore(state => state.loadMapsData)
    const updateMapSnapshot = useMapStore(state => state.updateMapSnapshot);

    const getSnapshot = useMarkerStore(state => state.getSnapshot);
    const loadSnapshot = useMarkerStore(state => state.loadSnapshot);
    const loadMarkers = useMarkerStore(state => state.loadMarkersData);
    const getSelectedMarker = useMarkerStore(state => state.getSelectedMarker);
    const clearSelectedMarkerId = useMarkerStore(state => state.clearSelectedMarkerId);

    //#endregion


    //#region ------------- HANDLES -------------

    // Apply the logic between stores
    // Also contains API calls relative to store change.

    /**
     * Callback called when maps data is changed.
     */
    const handleOnMapChange = (event: MapsChangeEvent | null) => {

        // API CALL RELATIVE TO MAP CHANGE

    };

    /**
     * Callback called when the selected map is changed.
     * Update the ImageOverlay Image and so update the image displayed as a map.
     */
    const handleSelectedMapChange = () => {

        // Cleans the map of any layer to avoid conflict
        map.eachLayer(layer => {
            if (layer instanceof L.ImageOverlay) {
                map.removeLayer(layer);
            }
        });

        const activeMap = getSelectedMap();
        if (!activeMap) return;

        L.imageOverlay(activeMap.url, activeMap.bounds).addTo(map);

        map.setMaxBounds(activeMap.bounds);
        map.invalidateSize();
        map.fitBounds(activeMap.bounds);

        const markersSnap = [...activeMap.mapSnapshot.markersData];
        const historySnap = activeMap.mapSnapshot.history;

        loadSnapshot(markersSnap, historySnap);
        clearSelectedMarkerId();
    };

    /**
     * Callback called on any history change.
     * Save the current snapshot to the selected map.
     */
    const handleHistoryChange = (event: MarkersChangeEvent | null) => {

        const activeMap = getSelectedMap();
        if (!activeMap) return;

        const { markers, history } = getSnapshot();

        const newSnapshot: Readonly<MapSnapshot> = { 
            markersData: [...markers], 
            history: history 
        }

        updateMapSnapshot(newSnapshot);

        // API CALL RELATIVE TO MARKER CHANGE
        
    };

    const handleSelectedMarkerIdChange = () => {

        const selectedMarker = getSelectedMarker();

        if (!selectedMarker) return;

        map.setView(selectedMarker.position);
    };

    useMapStore(state => state.onMapsDataChange = handleOnMapChange);
    useMapStore(state => state.onSelectedMapChange = handleSelectedMapChange);

    useMarkerStore(state => state.onHistoryChange = handleHistoryChange);
    useMarkerStore(state => state.onSelectedMarkerIdChange = handleSelectedMarkerIdChange);

    //#endregion


    //#region ------------- DATA LOADING -------------

    React.useEffect(() => {

        // API CALL TO LOAD MAPS AND MARKERS DATA
        // use the loadMaps and loadMarkers methods 

    }, [])

    //#endregion


    return null
}

