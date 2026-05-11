
///////////////////// MARKERS TYPES /////////////////////

/**
 * All crutial information for any marker
 */
export type MarkerData = {
    id: string,
    position: L.LatLngExpression;
    title?: string,
    subtitle?: string
    description?: string,
    color: string,
    iconId: string
}

/**
 * Same info as marker, but used only to create a new marker
 */
export type MarkerDraftData = Omit<MarkerData, 'id' | 'position'>;

///////////////////// UI TYPES /////////////////////

/**
 * State managing windows from the right side of the overlay
 */
export type RightWindowStates = 'CURSOR' | 'MARKER';

/**
 * State managing windows from the left side of the overlay
 */
export type LeftWindowStates = 'CLOSED' | 'PARAM' | 'HELP' | 'MAPS';

///////////////////// MAP TYPES /////////////////////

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