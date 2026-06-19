//#region ------------- MARKERS -------------

import type { LatLngExpression } from "leaflet";

/**
 * All inforamtion for the marker history system
 */
export type HistoryData = Readonly<{
    past: ReadonlyArray<{ 
        markersData: ReadonlyArray<MarkerData>, 
        event: MarkersChangeEvent | null
    }>,
    present: {
        markersData: ReadonlyArray<MarkerData>, 
        event: MarkersChangeEvent | null
    }
    future: ReadonlyArray<{
        markersData: ReadonlyArray<MarkerData>, 
        event: MarkersChangeEvent | null
    }>
}>;

/**
 * All crutial information for any marker
 */
export type MarkerData = Readonly<{
    id: string,
    position: LatLngExpression;
    title?: string,
    subtitle?: string
    description?: string,
    color: string,
    iconId: string,
}>;

/**
 * Used only to create a new marker
*/
export type MarkerDraftData = Readonly<Omit<MarkerData, 'id'>>;

/**
 * All event that change markers data can trigger
 */
export type MarkersChangeEvent = { 
    type: 'add',
    newMarker: MarkerData,
}
| { 
    type: 'remove', 
    id: string,
}
| { 
    type: 'update', 
    id: string,
    changes: Partial<MarkerDraftData>, 
}

//#endregion


//#region ------------- MAP -------------

/**
 * Data used to store an image 
 */
export type MapImageData = {
    id: string,
    name: string,
    url: string,
    width: number,
    height: number,
}

/**
 * All information relative to a map
 */
export type MapData = Readonly<{
    id: string,
    name: string,
    url: string,
    width: number,
    height: number,
    bounds: L.LatLngBounds,
    mapSnapshot: MapSnapshot,
}>;

export type MapSnapshot = Readonly<{
    markersData: ReadonlyArray<MarkerData>,
    history: HistoryData,
}>;

export type MapsChangeEvent = {
    type: 'add', 
    newMap: MapData,
}
| { 
    type: 'remove',
    id: string,
}
| { 
    type: 'update', 
    id: string,
    changes: Partial<Pick<MapData, "name" | "mapSnapshot">>,
}

//#endregion


//#region ------------- UI -------------

/**
 * State managing windows from the right side of the overlay
 */
export type RightWindowStates = 'CURSOR' | 'MARKER';

/**
 * State managing windows from the left side of the overlay
 */
export type LeftWindowStates = 'CLOSED' | 'PARAM' | 'HELP' | 'MAPS';

//#endregion