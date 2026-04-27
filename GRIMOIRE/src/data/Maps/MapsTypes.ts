
///////////////////// MARKERS TYPES /////////////////////

export type MarkerData = {
    id: string,
    position: L.LatLngExpression;
    title?: string,
    subtitle?: string
    description?: string,
    color: string,
    iconId: string
}

export type MarkerDraftData = Omit<MarkerData, 'id' | 'position'>;

///////////////////// UI TYPES /////////////////////

export type RightWindowStates = 'CURSOR' | 'MARKER';

export type LeftWindowStates = 'CLOSED' | 'INFO' | 'MAPS';

///////////////////// MAP TYPES /////////////////////

export type MapImageData = {
    id: string,
    name: string,
    url: string,
    width: number,
    height: number,
}