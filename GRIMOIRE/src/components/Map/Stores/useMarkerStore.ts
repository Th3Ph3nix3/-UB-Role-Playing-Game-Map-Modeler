import type { StateCreator } from 'zustand';
import type { LatLng } from 'leaflet';

import type { MarkerData, MarkerDraftData, HistoryData } from '@data/Maps/MapsTypes';

import { create } from 'zustand';

import { DebounceController } from '@utils/debounce';



//#region ------------- LOCAL -------------

const Debounce = new DebounceController();

/**
 * Internal method to commit a new marker data list to the history
 * @param set Attribute from zustand
 * @param get Attribute from zustand
 * @param nextMarkers New marker data list to commit
 */
const commit = (set: (partial: Partial<MarkerState>) => void, get: () => MarkerState, nextMarkers: ReadonlyArray<MarkerData>) => {

    const state = get();

    set({
        history: {
            past: [...state.history.past, state.history.present],
            present: nextMarkers,
            future: [],
        },
    });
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

        const updatedHistory = {
            past: state.history.past.slice(0, -1),
            present: previous,
            future: [state.history.present, ...state.history.future]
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

        const updatedHistory = {
            past: [...state.history.past, state.history.present],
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
    updateMarker: (id: string, partial: Partial<MarkerDraftData>) => void,

    /**
     * Remove a given marker
     * @param id id of the marker to remove
     */
    removeMarker: (id: string) => void,
}

const createMarkerSlice: SliceCreator<MarkerSlice> = (set, get, _store) => ({

    markersData: [],

    addMarker: (draft, latlng) => {

        const state = get();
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

        const updatedMarkersData = [...state.markersData, newMarker];

        set({ markersData: updatedMarkersData });
        commit(set, get, updatedMarkersData);
    },

    updateMarker: (id: string, partial: Partial<MarkerDraftData>) => {

        const state = get();

        const updatedMarkersData = state.markersData.map(marker => 
            marker.id === id ? { ...marker, ...partial } : marker
        );
        
        const keys = Object.keys(partial);
        
        const toDebounce = new Set(['title', 'subtitle', 'description']);
        
        if (keys.every(key => toDebounce.has(key))) {

            set({ markersData: updatedMarkersData });
            
            Debounce.debStart(() => commit(set, get, updatedMarkersData), 200);
        }
        else {

            Debounce.debCancel();

            set({ markersData: updatedMarkersData });
            commit(set, get, updatedMarkersData);            
        }

    },

    removeMarker: (id: string) => {

        const state = get();
        Debounce.debCancel();

        const updatedMarkersData = state.markersData.filter(marker =>
            marker.id !== id
        );

        set({ markersData: updatedMarkersData });
        commit(set, get, updatedMarkersData);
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
export const useMarkerStore = create<MarkerState> ((set, get, _store) => ({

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

//#endregion