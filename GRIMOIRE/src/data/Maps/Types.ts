import type { MarkerState } from "./States";

export type MarkerData = {
    id: string,
    position: L.LatLngExpression;
    title: string,
    subtitle?: string
    description?: string,
    color: string,
    iconId: string
    isDraggable: boolean,
    state: MarkerState,
}

export type MarkerDraftData = Omit<MarkerData, 'id' | 'position' | 'isDraggable' | 'state'>;