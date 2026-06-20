import type { MapData, MapsChangeEvent, MapSnapshot } from '@data/Maps/MapsTypes';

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
const updateMap = (set: (partial: Partial<MapState>) => void, get: () => MapState, partial: Partial<Pick<MapData, "name" | "mapSnapshot">>, id?: string) => {

    const state = get();
    const idToUp = id ?? state.selectedMapId;

    if (!idToUp) return;

    const updatedMapsData = state.mapsData.map(map => map.id === idToUp ? {...map, ...partial } : map);
    const event: MapsChangeEvent = { type: 'update', id: idToUp, changes: partial };

    set({ mapsData: updatedMapsData });

    state.onMapsDataChange?.(event)
};

//#endregion



//#region ------------- STORE -------------

type MapState = {

    /**
     * State: List of all map data
     */
    readonly mapsData: ReadonlyArray<MapData>,

    /**
     * State: Id of the currently selected map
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
     * Get the currently selected map by the selected map id
     * - / ! \ WARNING : If the goal is to get a reactive state of the selected map, get it like so : useMapStore(state => state.getSelectedMap());
     * @returns Return the map data corresponding of the currently selected map id
     */
    getSelectedMap: () => MapData | null,

    /**
     * Clear the selected map id
     */
    clearSelectedMapId: () => void,


    /**
     * Load a new maps data set
     * @param newMapsData New maps data set to load
     */
    loadMapsData: (newMapsData: MapData[], defaultSelect?: boolean) => void,

    /**
     * Callback function called when the markersData is updated through:
     * - addMap
     * - updateMap
     * - removeMap
     * @param mapsChangeEvent Type of event that triggered the change
     */
    onMapsDataChange: ((mapsChangeEvent: MapsChangeEvent | null) => void) | null,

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
        
        const { mapsData, setSelectedMapId, onMapsDataChange } = get();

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
                        history: { past: [], present: { markersData: [], event: null }, future: [] }
                    }
                };

                const updatedMapsData = [...mapsData, newMap];
                const event: MapsChangeEvent = { type: 'add', newMap: newMap };

                set({ mapsData: updatedMapsData });
                setSelectedMapId(newMap.id);

                onMapsDataChange?.(event);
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

        const { mapsData, selectedMapId, setSelectedMapId, onMapsDataChange } = get();
        const idToUp = id ?? selectedMapId;

        if (!idToUp) return;

        const removed = mapsData.find(map => map.id === idToUp);
        if (removed) URL.revokeObjectURL(removed.url);
        
        const updatedMapsData = mapsData.filter(m => m.id !== idToUp);
        const event: MapsChangeEvent = { type: 'remove', id: idToUp };
        const index = mapsData.findIndex(map => map.id === idToUp);

        set({ mapsData: updatedMapsData });
        setSelectedMapId(updatedMapsData[index]?.id ?? updatedMapsData[index - 1]?.id);

        onMapsDataChange?.(event);
    },

    setSelectedMapId: (id: string) => {

        const { mapsData, selectedMapId, onSelectedMapChange } = get();

        if (selectedMapId === id) return;

        if (mapsData.find(map => map.id === id)) {

            set({ selectedMapId: id });
            
            onSelectedMapChange?.();
        }
    },

    getSelectedMap: () => {

        const { mapsData, selectedMapId } = get();

        return mapsData.find(map => map.id === selectedMapId) ?? null
    },

    clearSelectedMapId: () => {

        set({ selectedMapId: null });
    },

    loadMapsData: (newMapsData: MapData[], defaultSelect: boolean = true) => {

        const { setSelectedMapId } = get();

        set({ mapsData: newMapsData });

        if (newMapsData.length > 0 && defaultSelect) setSelectedMapId(newMapsData[0].id);
    },

    onMapsDataChange: null,

    onSelectedMapChange: null,
}));

export default useMapStore;

//#endregion