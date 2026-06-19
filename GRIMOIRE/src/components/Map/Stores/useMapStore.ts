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
const updateMap = (set: (partial: Partial<MapState>) => void, get: () => MapState, partialMapData: Partial<MapData>, id?: string) => {

    const state = get();

    const updatedMapsData = state.mapsData.map(map => map.id === (id ?? state.selectedMapId) ? {...map, ...partialMapData } : map);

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
     * Id of the currently selected map
     */
    readonly selectedMapId: string | null,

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
    updateMapName: (newName: string, id?: string) => void,

    /**
     * Method to change a map snapshot when it's
     * @param id 
     * @param newSnapshot 
     * @returns 
     */
    updateMapSnapshot: (newSnapshot: MapSnapshot, id?: string) => void,

    /**
     * Method that delete the map by the id passed in param
     * @param id Id of the map that will be removed
     */
    removeMap: (id?: string) => void,

    /**
     * Set a new selected map id
     * @param id Id of the newly selected map
     */
    setSelectedMapId: (id: string) => void,

    /**
     * Clear the selected map id
     */
    clearSelectedMapId: () => void,

    /**
     * Get the currently selected map by the selected map id
     * - / ! \ WARNING : If the goal is to get a reactive state of the selected map, get it like so : useMapStore(state => state.getSelectedMap());
     * @returns Return the map data corresponding of the currently selected map id
     */
    getSelectedMap: () => MapData | null,

    /**
     * Callback function called when selectedMapId change
     */
    onSelectedMapChange: (() => void) | null,
}

export const useMapStore = create<MapState> ((set, get) => ({

    mapsData: [],

    selectedMapId: null,

    addMap: (files: FileList | null) => {

        if (!files) return;
        
        const { mapsData, setSelectedMapId } = get();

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

                const updatedMapsData = [...mapsData, newMap];

                set({ mapsData: updatedMapsData });
                setSelectedMapId(newMap.id);
            };
        });
    },

    updateMapName: (newName: string, id?: string) => {

        updateMap(set, get, { name: newName }, id);
    },

    updateMapSnapshot: (newSnapshot: MapSnapshot, id?: string) => {

        updateMap(set, get, { mapSnapshot: newSnapshot }, id);
    },

    removeMap: (id?: string) => {

        const { mapsData, selectedMapId, setSelectedMapId } = get();

        const removed = mapsData.find(map => map.id === (id ?? selectedMapId));
        if (removed) URL.revokeObjectURL(removed.url);
        
        const updatedMapsData = mapsData.filter(m => m.id !== (id ?? selectedMapId));
        const index = mapsData.findIndex(map => map.id === (id ?? selectedMapId));

        set({ mapsData: updatedMapsData });
        setSelectedMapId(updatedMapsData[index]?.id ?? updatedMapsData[index - 1]?.id);
    },

    setSelectedMapId: (id: string) => {

        const { mapsData, selectedMapId, onSelectedMapChange: onMapChange } = get();

        if (selectedMapId === id) return;

        if (mapsData.find(marker => marker.id === id)) {

            set({ selectedMapId: id });
            onMapChange?.();
        }
    },

    clearSelectedMapId: () => {

        set({ selectedMapId: null });
    },

    getSelectedMap: () => {

        const { mapsData, selectedMapId } = get();

        return mapsData.find(map => map.id === selectedMapId) ?? null
    },

    onSelectedMapChange: null,
}));

export default useMapStore;

//#endregion