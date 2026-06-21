import type { StateCreator } from 'zustand';
import type { LatLng } from 'leaflet';

import type { MarkerData, MarkerDraftData, HistoryData, MarkersEvent } from '@data/Maps/MapsTypes';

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
const commit = (set: (partial: Partial<MarkerState>) => void, get: () => MarkerState, event: MarkersEvent) => {

    const state = get();

    const updatedHistory: HistoryData = {
        past: [...state.history.past, {
            markersData: state.history.present.markersData,
            event: state.history.present.event,
        }],
        present: {
            markersData: state.markersData,
            event: event
        },
        future: [],
    };
    
    set({ history: updatedHistory });

    state.onHistoryChange?.(event)
};

type SliceCreator<T> = StateCreator<MarkerState, [], [], T>;

//#endregion



//#region ------------- HISTORY -------------

type HistorySlice = {

    /**
     * State: History used to save previous markers state and enable to undo / redo it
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
     * Load a new history data set
     * - / ! \ WARNING: Doesn't cause a onHistoryChange call.
     * @param newHistorytData New history data set to load
     */
    loadHistoryData: (newHistoryData: HistoryData) => void,

    /**
     * Callback function called when history change through:
     * - commit (debounced when the change is a text update to avoid overload)
     * - undo
     * - redo
     * - loadHistory
     */
    onHistoryChange: ((markersChangeEvent: MarkersEvent | null) => void) | null,
}

const createHistorySlice: SliceCreator<HistorySlice> = (set, get, _store) => ({

    history: {
        past: [],
        present: { markersData: [], event: null },
        future: []
    },

    undo: () => {

        const { history, setSelectedMarkerId, clearSelectedMarkerId, onHistoryChange, onMarkersDataChange } = get();
        Debounce.debCancel();

        const historyPastLength = history.past.length;
        
        if (historyPastLength === 0) return;

        const previous = history.past[historyPastLength - 1];

        const updatedHistory: HistoryData = {
            past: history.past.slice(0, -1),
            present: {
                markersData: previous.markersData,
                event: previous.event,
            },
            future: [{
                markersData: history.present.markersData,
                event: history.present.event,
            }, 
            ...history.future]
        };

        const presentEvent = history.present.event;
        if (!presentEvent) { console.error('No event to revert'); return;}

        let eventedMarkerId: string | null;
        let undoneEvent: MarkersEvent;

        switch (presentEvent.type) {

            case 'add':
                undoneEvent = {
                    type: 'remove',
                    id: presentEvent.id,
                    removedMarker: presentEvent.newMarker,
                }

                eventedMarkerId = null;
                break;
            
            case 'update':
                undoneEvent = {
                    type: 'update',
                    id: presentEvent.id,
                    changes: presentEvent.oldData,
                    oldData: presentEvent.changes,
                }

                eventedMarkerId = presentEvent.id;
                break;

            case 'remove':
                undoneEvent = {
                    type: 'add',
                    id: presentEvent.id,
                    newMarker: presentEvent.removedMarker,
                }

                eventedMarkerId = presentEvent.id;
                break;
        }
        

        set({ 
            history: updatedHistory, 
            markersData: previous.markersData,
        });
        eventedMarkerId ? setSelectedMarkerId(eventedMarkerId) : clearSelectedMarkerId();


        onMarkersDataChange?.(undoneEvent);
        onHistoryChange?.(undoneEvent);
    },

    redo: () => {

        const { history, setSelectedMarkerId, clearSelectedMarkerId, onHistoryChange, onMarkersDataChange } = get();
        Debounce.debCancel();

        const historyFutureLength = history.future.length;
       
        if (historyFutureLength === 0) return;

        const next = history.future[0];

        const updatedHistory: HistoryData = {
            past: [...history.past, {
                markersData: history.present.markersData,
                event: history.present.event,
            }],
            present: {
                markersData: next.markersData,
                event: next.event,
            },
            future: history.future.slice(1)
        };

        const nextEvent = next.event;
        const eventedMarkerId = (nextEvent?.type === 'add')    ? nextEvent.newMarker.id :
                                (nextEvent?.type === 'update') ? nextEvent.id :
                                (nextEvent?.type === 'remove') ? null : null;
       
        set({ 
            history: updatedHistory, 
            markersData: next.markersData,
        });
        eventedMarkerId ? setSelectedMarkerId(eventedMarkerId) : clearSelectedMarkerId();

        onMarkersDataChange?.(next.event);
        onHistoryChange?.(next.event);
    },

    loadHistoryData: (newHistoryData: HistoryData) => {

        set({ history: newHistoryData });
    },

    onHistoryChange: null,
});

//#endregion



//#region ------------- MARKER -------------

type MarkerSlice = {

    /**
     * State: list of all placed markers data
     */
    readonly markersData: ReadonlyArray<MarkerData>,

    /**
     * State: Id of the currently selected marker
     */
    readonly selectedMarkerId: string | null,

    /**
     * State: Tells if markers are deactivated, meaning they can't be interacted with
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
     * Get the currently selected marker id
     * - / ! \ WARNING: If the goal is to get a reactive state of the selected marker, get it like so : useMarkerStore(state => state.getSelectedMarker());
     * @returns Return the marker data corresponding of the currently selected marker id
     */
    getSelectedMarker: () => MarkerData | null,

    /**
     * Clear the selected marker id
     */
    clearSelectedMarkerId: () => void,

    /**
     * Set if markers are to be deactivated
     * @param deactivated If markers are to be deactivated or not
     */
    setAreMarkerDeactivated: (deactivated: boolean) => void,

    /**
     * Load a new markers data set
     * - / ! \ WARNING: Doesn't cause a onMapchange call
     * @param newMarkersData New markers data set to load
     */
    loadMarkersData: (newMarkersData: MarkerData[]) => void,

    /**
     * Callback function called when the markersData is updated through:
     * - addMarker
     * - updateMarker (/ ! \ Not debounced in case of text update, please use onHistoryChange for that purpose)
     * - removeMarker
     * @param markersChangeEvent Type of event that triggered the change
     */
    onMarkersDataChange: ((markersEvent: MarkersEvent | null) => void) | null,

    /**
     * Callback function called when selectedMarkerId change
     */
    onSelectedMarkerIdChange: ((id: string | null) => void) | null,
};

const createMarkerSlice: SliceCreator<MarkerSlice> = (set, get, _store) => ({

    markersData: [],

    selectedMarkerId: null,

    areMarkersDeactivated: false,

    addMarker: (draft: MarkerDraftData, latlng: LatLng) => {

        const { markersData, onMarkersDataChange } = get();

        Debounce.debCancel();

        const newMarker: MarkerData = {
            id: crypto.randomUUID(),
            position: latlng,

            title: draft.title ?? '',
            subtitle: draft.subtitle ?? '',
            description: draft.description ?? '',
            color: draft.color,
            iconId: draft.iconId,
        };

        const updatedMarkersData = [...markersData, newMarker];
        const event: MarkersEvent = { type: 'add', id: newMarker.id, newMarker: newMarker }

        set({ markersData: updatedMarkersData });
        commit(set, get, event);

        onMarkersDataChange?.(event);
    },

    updateMarker: (partial: Partial<MarkerDraftData>, id?: string) => {

        const { markersData, selectedMarkerId, onMarkersDataChange } = get();
        const idToUp = id ?? selectedMarkerId;

        if (!idToUp) return;

        
        const updatedMarkersData = markersData.map(marker => marker.id === idToUp ? { ...marker, ...partial } : marker);
        
        const changesKeys = Object.keys(partial ?? {});
        const oldChanges: Record<string, unknown> = {};
        const updatedMarker = markersData.find(marker => marker.id === idToUp);

        for (const key of changesKeys) oldChanges[key] = (updatedMarker as Record<string, unknown>)[key];

        const event: MarkersEvent = { type: 'update', id: idToUp, changes: partial, oldData: oldChanges }
        
        const keys = Object.keys(partial);
        
        const toDebounce = new Set(['title', 'subtitle', 'description']);
        
        if (keys.every(key => toDebounce.has(key))) {

            set({ markersData: updatedMarkersData });
            
            Debounce.debStart(() => commit(set, get, event), 200);
        }
        else {

            Debounce.debCancel();

            set({ markersData: updatedMarkersData });
            commit(set, get, event);
        }
        
        onMarkersDataChange?.(event);
    },

    removeMarker: (id?: string) => {

        const { markersData, selectedMarkerId, onMarkersDataChange } = get();
        const idToUp = id ?? selectedMarkerId;

        if (!idToUp) return;

        Debounce.debCancel();

        const removedMarker = markersData.find(marker => marker.id === idToUp);

        if (!removedMarker) { console.error("Couldn't find marker id, remove aborted"); return; }

        const updatedMarkersData = markersData.filter(marker => marker.id !== idToUp);
        const event: MarkersEvent = { type: 'remove', id: idToUp, removedMarker };

        set({ 
            markersData: updatedMarkersData, 
            selectedMarkerId: null
        });
        commit(set, get, event);

        onMarkersDataChange?.(event);
    },
    
    setSelectedMarkerId: (id: string) => {

        const { markersData, selectedMarkerId, areMarkersDeactivated, onSelectedMarkerIdChange } = get();

        if (areMarkersDeactivated) return;

        if (selectedMarkerId === id) set({ selectedMarkerId: null });
        else if (markersData.find(marker => marker.id === id)) {

            set({ selectedMarkerId: id });

            onSelectedMarkerIdChange?.(id)
        }
    },

    getSelectedMarker: () => {

        const { markersData, selectedMarkerId } = get();

        return markersData.find(marker => marker.id === selectedMarkerId) ?? null
    },

    clearSelectedMarkerId: () => {

        const { onSelectedMarkerIdChange } = get();

        set({ selectedMarkerId: null });

        onSelectedMarkerIdChange?.(null)
    },

    setAreMarkerDeactivated: (deactivated: boolean) => {
        
        set({ areMarkersDeactivated: deactivated });
    },

    loadMarkersData: (newMarkersData: MarkerData[]) => {

        set({ markersData: newMarkersData });
    },

    onMarkersDataChange: null,

    onSelectedMarkerIdChange: null,
});

//#endregion



//#region ------------- STORE -------------

type MarkerState = MarkerSlice & HistorySlice & {

    getSnapshot: () => { markers: MarkerData[], history: HistoryData};

    /**
     * Load a marker data list with its history.
     * - / ! \ WARNING: Doesn't cause a onMapchange or onHistoryChange call.
     * @param markersToLoad marker data list to load in the markderData state
     * @param historyToLoad history data to load in the history state
     */
    loadSnapshot: (markersToLoad: MarkerData[], historyToLoad: HistoryData) => void,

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

    getSnapshot: () => {

        const { markersData, history } = get();

        return { markers: [...markersData], history: history}
    },

    loadSnapshot: (markersToLoad: MarkerData[], historyToLoad: HistoryData) => {

        Debounce.debCancel();

        set({ 
            markersData: markersToLoad,
            history: historyToLoad,
        })
    },

    clear: () => {
        
        Debounce.debCancel();

        set({
            markersData: [],
            history: { past: [], present: { markersData: [], event: null }, future: [] },
        });
    }
}));

export default useMarkerStore;

//#endregion