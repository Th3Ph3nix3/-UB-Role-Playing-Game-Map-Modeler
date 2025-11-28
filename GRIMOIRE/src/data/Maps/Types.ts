export type MarkerData = {
    id: string,
    position: L.LatLngExpression;
    title: string,
    subtitle?: string
    description?: string,
    color: string,
    iconId: string
}

export type MarkerDraftData = Omit<MarkerData, 'id' | 'position'>;