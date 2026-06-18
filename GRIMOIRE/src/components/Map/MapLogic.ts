import React from 'react';
import L from 'leaflet';

import { useMap } from 'react-leaflet';

import { useMapStore } from './Stores/useMapStore';

export function MapLogic() {

    ////////////////////// MAP HOOK //////////////////////

    // Leaflet hook to get the map instance.
    const map = useMap();

    ////////////////////// STORE //////////////////////

    const activeMap = useMapStore(state => state.mapsData.find(map => map.id === state.selectedMapId) ?? null);

    ////////////////////// UI LOGIC //////////////////////

    // Update the ImageOverlay Image and so
    // update the image displayed as a map
    React.useEffect(() => {
        
        // Cleans the map of any layer to avoid conflict
        map.eachLayer(layer => {
            if (layer instanceof L.ImageOverlay) {
                map.removeLayer(layer);
            }
        });

        if (!activeMap) return;

        L.imageOverlay(activeMap.url, activeMap.bounds).addTo(map);

        map.setMaxBounds(activeMap.bounds);
        map.invalidateSize();
        map.fitBounds(activeMap.bounds);

    }, [map, activeMap]);

    return null
}

