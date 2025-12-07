import { Marker } from "react-leaflet";
import { createSvgIcon } from "./createSvgIcon";

export type MarkerData = {
    id: string,
    position: L.LatLngExpression;
    title: string,
    subtitle?: string
    description?: string,
    color: string,
    iconId: string
}

type MarkerLayerProps = {
    markers: MarkerData[],
    onMarkerClick(m: MarkerData): void,
}

export function MarkerLayer({ markers, onMarkerClick }: MarkerLayerProps) {

    return (
        <>
        {markers.map((m) => (
            <Marker
                key={m.id}
                position={m.position}
                icon={createSvgIcon(m.iconId, m.color)}
                eventHandlers={{ click: e => {
                    markers.find(m => m.position === e.latlng);
                    onMarkerClick(m);
                } }}
            >
            </Marker>
        ))}
        </>
    );
}