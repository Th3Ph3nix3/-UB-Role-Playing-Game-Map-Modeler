import React from 'react';

import type { MarkerData } from '@data/Maps/MapsTypes';

/**
 * - past    : list of previous state saved after a commit
 * - present : current state in use
 * - future  : list of previous state saved after an undo
 */
type HistoryState = {
    past: MarkerData[][];
    present: MarkerData[];
    future: MarkerData[][];
};

/**
 * Methods used to interact with the history
 */
export type HistoryMethods = {
    commit: (update: React.SetStateAction<MarkerData[]>) => void,
    debouncedCommit: (update: React.SetStateAction<MarkerData[]>, delay?: number) => void,
    undo: () => void,
    redo: () => void,
}

/**
 * Give the different methods used to interact with the history
 * @param setMarkers Setter of the markers state
 * @returns Multiple methods to interact with the history
 */
export function useMapHistory(setMarkers: React.Dispatch<React.SetStateAction<MarkerData[]>>): HistoryMethods {

    /**
     * History used to save previous markers state and enable to undo / redo it
     * - current.past    : list of previous state saved after a commit
     * - current.present : current state in use
     * - current.future  : list of previous state saved after an undo
     */
    const historyRef = React.useRef<HistoryState>({
        past: [],
        present: [],
        future: []
    });

    /**
     * Set a new present state and save the last state to the past list
     * @param update Updated list of markers data to add to the history
     */
    const commit = React.useCallback((update: React.SetStateAction<MarkerData[]>) => {

        // Compute the next markers the same way React would
        const nextMarkers = typeof update === "function" ? (update as (prev: MarkerData[]) => MarkerData[])(historyRef.current.present) : update;

        historyRef.current = {
            past: [...historyRef.current.past, historyRef.current.present],
            present: nextMarkers,
            future: [],
        };

        setMarkers(nextMarkers);
        
    },[setMarkers]);

    /**
     * Id of the last timeout created for the debouncedCommit
     */
    const lastTimeout = React.useRef<number | null>(null);

    /**
     * Save a new state only if there is no new change in the delay time (in ms)
     * @param update Updated list of markers data to add to the history, passed to the commit function
     * @param delay Delay (in ms) without change necessary for a commit, default to 250 ms
     */
    const debouncedCommit = React.useCallback((update: React.SetStateAction<MarkerData[]>, delay: number = 250) => {

        setMarkers(update);

        if (lastTimeout.current !== null) clearTimeout(lastTimeout.current);

        const timeoutId = window.setTimeout(() => commit(update), delay);

        lastTimeout.current = timeoutId;

    }, [commit, setMarkers]);

    /**
     * Undo the present state of the history for the lastest state saved
     */
    const undo = React.useCallback(() => {

        const history = historyRef.current;

        if (history.past.length === 0) return;

        const previous = history.past[history.past.length - 1];

        historyRef.current = {
            past: history.past.slice(0, -1),
            present: previous,
            future: [history.present, ...history.future],
        };

        setMarkers(previous);

    }, [setMarkers]);

    /**
     * Put back to the present state the lastest state undone
     */
    const redo = React.useCallback(() => {

        const history = historyRef.current;

        if (history.future.length === 0) return;

        const next = history.future[0];

        historyRef.current = {
            past: [...history.past, history.present],
            present: next,
            future: history.future.slice(1),
        };

        setMarkers(next);

    }, [setMarkers]);

    return React.useMemo(() => ({ commit, debouncedCommit, undo, redo, }), [commit, debouncedCommit, undo, redo]);
}