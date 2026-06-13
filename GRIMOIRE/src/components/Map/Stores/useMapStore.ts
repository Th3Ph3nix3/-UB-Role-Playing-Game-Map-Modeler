import type { MapData, MapSnapshot } from '@data/Maps/MapsTypes';

import { LatLngBounds } from 'leaflet';

import { create } from 'zustand';



//#region ------------- LOCAL -------------

/**
 * Internal method to facilitate the implementation of updateMapName and updateMapSnapshot
 * @param set Attribute from zustand
 * @param get Attribute from zustand
 * @param id id of the map data to update
 * @param partialMapData partial information to be updated
 */
const updateMap = (set: (partial: Partial<MapState>) => void, get: () => MapState, id: string, partialMapData: Partial<MapData>) => {

    const state = get();

    const updatedMapsData = state.mapsData.map(map => map.id === id ? {...map, ...partialMapData } : map);

    set({ mapsData: updatedMapsData });
};

//#endregion



//#region ------------- STORE -------------

type MapState = {

    /**
     * List of all map data
     */
    readonly mapsData: ReadonlyArray<MapData>,

    /**
     * Method that add the maps from a input
     * @param files file list given by the onChange event : e.target.files
     */
    addMap: (files: FileList | null) => void,

    /**
     * Method to change a map name
     * @param id id of the map to update
     * @param newName new name of the map
     */
    updateMapName: (id: string, newName: string) => void,

    /**
     * Method to change a map snapshot when it's
     * @param id 
     * @param newSnapshot 
     * @returns 
     */
    updateMapSnapshot: (id: string, newSnapshot: MapSnapshot) => void,

    /**
     * Method that delete the map by the id passed in param
     * @param id Id of the map that will be removed
     */
    removeMap: (id: string) => void,

}

export const useMapStore = create<MapState> ((set, get) => ({

    mapsData: [],

    addMap: (files: FileList | null) => {

        if (!files) return;
        
        const state = get();

        Array.from(files).forEach(file => {
            const url = URL.createObjectURL(file);

            const img = new Image();
            img.src = url;

            img.onload = () => {
                const id = crypto.randomUUID();
                const bounds = new LatLngBounds([[0, 0], [img.height, img.width]]);

                const newMap: MapData = {
                    id,
                    name: file.name,
                    url,
                    width: img.width,
                    height: img.height,
                    bounds,
                    mapSnapshot: {
                        markersData: [],
                        history: { past: [], present: [], future: [] }
                    }
                };

                const updatedMapsData = [...state.mapsData, newMap];

                set({ mapsData: updatedMapsData });
            };
        });
    },

    updateMapName: (id: string, newName: string) => {

        updateMap(set, get, id, ({ name: newName }));
    },

    updateMapSnapshot: (id: string, newSnapshot: MapSnapshot) => {

        updateMap(set, get, id, ({ mapSnapshot: newSnapshot }));
    },

    removeMap: (id: string) => {

        const state = get();

        const removed = state.mapsData.find(map => map.id === id);

        if (removed) URL.revokeObjectURL(removed.url);
        
        const updatedMapsData = state.mapsData.filter(m => m.id !== id);

        set({ mapsData: updatedMapsData })
    }
}));

//#endregion