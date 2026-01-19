import type { MarkerStates } from "./States";

export type MarkerData = {
    id: string,
    position: L.LatLngExpression;
    title?: string,
    subtitle?: string
    description?: string,
    color: string,
    iconId: string
    isDraggable: boolean,
    state: MarkerStates,
}

export type MarkerDraftData = Omit<MarkerData, 'id' | 'position' | 'isDraggable' | 'state'>;

export type MapData = {
    id: string,
    name: string,
    url: string | null
}