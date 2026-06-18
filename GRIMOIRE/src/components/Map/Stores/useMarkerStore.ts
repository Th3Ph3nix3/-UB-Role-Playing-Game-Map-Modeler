import type { StateCreator } from 'zustand';
import type { LatLng } from 'leaflet';

import type { MarkerData, MarkerDraftData, HistoryData } from '@data/Maps/MapsTypes';

import { create } from 'zustand';

import DebounceController from '@utils/debounce';



//#region ------------- LOCAL -------------

const Debounce = new DebounceController();

/**
 * Internal method to commit a new marker data list to the history
 * @param set Attribute from zustand
 * @param get Attribute from zustand
 * @param nextMarkers New marker data list to commit
 */
const commit = (set: (partial: Partial<MarkerState>) => void, get: () => MarkerState, oldMarkersData: MarkerData[]) => {

    const state = get();

    const updatedHistory: HistoryData = {
        past: [...state.history.past, oldMarkersData],
        present: state.markersData,
        future: [],
    };
    
    set({ history: updatedHistory });
};

type SliceCreator<T> = StateCreator<MarkerState, [], [], T>;

//#endregion



//#region ------------- HISTORY -------------

type HistorySlice = {

    /**
     * History used to save previous markers state and enable to undo / redo it
     * - past    : list of previous state saved after a commit
     * - present : current state in use
     * - future  : list of previous state saved after an undo
     */
    readonly history: HistoryData,

    /**
     * Undo the present state of the history for the lastest state saved
     */
    undo: () => void,

    /**
     * Put back to the present state the lastest state undone
     */
    redo: () => void,
}

const createHistorySlice: SliceCreator<HistorySlice> = (set, get, _store) => ({

    history: {
        past: [],
        present: [],
        future: []
    },

    undo: () => {

        const state = get();
        Debounce.debCancel();

        const historyPastLength = state.history.past.length;
        
        if (historyPastLength === 0) return;

        const previous = state.history.past[historyPastLength - 1];

        const updatedHistory: HistoryData = {
            past: state.history.past.slice(0, -1),
            present: previous,
            future: [state.markersData, ...state.history.future]
        };

        set({
            markersData: previous,
            history: updatedHistory
        });
    },

    redo: () => {

        const state = get();
        Debounce.debCancel();

        const historyFutureLength = state.history.future.length;
       
        if (historyFutureLength === 0) return;

        const next = state.history.future[0];

        const updatedHistory: HistoryData = {
            past: [...state.history.past, state.markersData],
            present: next,
            future: state.history.future.slice(1)
        };
       
        set({
            markersData: next,
            history: updatedHistory
        });
    }
});

//#endregion



//#region ------------- MARKER -------------

type MarkerSlice = {

    /**
     * List of all placed markers data
     */
    readonly markersData: ReadonlyArray<MarkerData>,

    /**
     * Id of the currently selected marker
     */
    readonly selectedMarkerId: string | null,

    /**
     * Tells if markers are deactivated, meaning they can't be interacted with
     */
    readonly areMarkersDeactivated: boolean,

    /**
     * Adds a marker to the marker data list
     * @param draft New marker data
     * @param latlng New marker position
     */
    addMarker: (draft: MarkerDraftData, latlng: LatLng) => void,

    /**
     * Update a given marker
     * @param id Id of the marker to update
     * @param partial Data to update
     */
    updateMarker: (partial: Partial<MarkerDraftData>, id?: string) => void,

    /**
     * Remove a given marker
     * @param id id of the marker to remove
     */
    removeMarker: (id?: string) => void,
    
    /**
     * Set a new selected marker id
     * @param id Id of the newly selected marker
     */
    setSelectedMarkerId: (id: string) => void,

    /**
     * Clear the selected marker id
     */
    clearSelectedMarkerId: () => void,

    /**
     * Get the currently selected marker id
     * - / ! \ WARNING : If the goal is to get a reactive state of the selected marker, get it like so : useMarkerStore(state => state.getSelectedMarker());
     * @returns Return the marker data corresponding of the currently selected marker id
     */
    getSelectedMarker: () => MarkerData | null,

    /**
     * Set if markers are to be deactivated
     * @param deactivated If markers are to be deactivated or not
     */
    setAreMarkerDeactivated: (deactivated: boolean) => void,
};

const createMarkerSlice: SliceCreator<MarkerSlice> = (set, get, _store) => ({

    markersData: [],

    selectedMarkerId: null,

    areMarkersDeactivated: false,

    addMarker: (draft: MarkerDraftData, latlng: LatLng) => {

        const { markersData } = get();

        Debounce.debCancel();

        const newMarker: MarkerData = {
            id: crypto.randomUUID(),
            position: [latlng.lat, latlng.lng],

            title: draft.title ?? '',
            subtitle: draft.subtitle ?? '',
            description: draft.description ?? '',
            color: draft.color,
            iconId: draft.iconId,
        };

        const updatedMarkersData = [...markersData, newMarker];
        const oldMarkersData = [...markersData];

        set({ markersData: updatedMarkersData });
        commit(set, get, oldMarkersData);
    },

    updateMarker: (partial: Partial<MarkerDraftData>, id?: string) => {

        const { markersData, selectedMarkerId } = get();

        const updatedMarkersData = markersData.map(marker => 
            marker.id === (id ?? selectedMarkerId) ? { ...marker, ...partial } : marker
        );
        const oldMarkersData = [...markersData];
        
        const keys = Object.keys(partial);
        
        const toDebounce = new Set(['title', 'subtitle', 'description']);
        
        if (keys.every(key => toDebounce.has(key))) {

            set({ markersData: updatedMarkersData });
            
            Debounce.debStart(() => commit(set, get, oldMarkersData), 200);
        }
        else {

            Debounce.debCancel();

            set({ markersData: updatedMarkersData });
            commit(set, get, oldMarkersData);            
        }

    },

    removeMarker: (id?: string) => {

        const { markersData, selectedMarkerId } = get();

        Debounce.debCancel();

        const updatedMarkersData = markersData.filter(marker =>
            marker.id !== (id ?? selectedMarkerId)
        );
        const oldMarkersData = [...markersData];

        set({ 
            markersData: updatedMarkersData, 
            selectedMarkerId: null
        });
        commit(set, get, oldMarkersData);
    },
    
    setSelectedMarkerId: (id: string) => {

        const { markersData, selectedMarkerId } = get();

        if (selectedMarkerId === id) set({ selectedMarkerId: null });
        else if (markersData.find(marker => marker.id === id)) set({ selectedMarkerId: id });
    },

    clearSelectedMarkerId: () => {

        set({ selectedMarkerId: null });
    },

    getSelectedMarker: () => {

        const { markersData, selectedMarkerId } = get();

        return markersData.find(marker => marker.id === selectedMarkerId) ?? null
    },

    setAreMarkerDeactivated: (deactivated: boolean) => {
        
        set({ areMarkersDeactivated: deactivated });
    },
});

//#endregion



//#region ------------- STORE -------------

type MarkerState = MarkerSlice & HistorySlice & {

    /**
     * Load a marker data list with its history
     * @param markersToLoad marker data list to load in the markderData state
     * @param historyToLoad history data to load in the history state
     */
    load: (markersToLoad: MarkerData[], historyToLoad: HistoryData) => void,

    /**
     * Clear the markers data list and history
     */
    clear: () => void,
}

/**
 * Store to call to get the marker data list and the
 * methods needed to modify it
 */
const useMarkerStore = create<MarkerState> ((set, get, _store) => ({

    ...createHistorySlice(set, get, _store),

    ...createMarkerSlice(set, get, _store),

    load: (markersToLoad: MarkerData[], historyToLoad: HistoryData) => {
        
        Debounce.debCancel();

        set({
            markersData: markersToLoad,
            history: historyToLoad
        });
    },

    clear: () => {
        
        Debounce.debCancel();

        set({
            markersData: [],
            history: { past: [], present: [], future: [] },
        });
    }
}));

export default useMarkerStore;

//#endregion