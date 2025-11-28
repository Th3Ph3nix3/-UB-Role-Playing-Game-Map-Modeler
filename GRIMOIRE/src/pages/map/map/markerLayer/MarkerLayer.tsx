import { Marker, Popup } from "react-leaflet";
import { createSvgIcon } from "../../utils/createSvgIcon";

export type MarkerData = {
    id: string,
    position: L.LatLngExpression;
    title: string,
    subtitle?: string
    description?: string,
    color: string,
    iconId: string
}

export function MarkerLayer({ markers }: { markers: MarkerData[] }) {
    return (
        <>
        {markers.map((m) => (
            <Marker
            key={m.id}
            position={m.position}
            icon={createSvgIcon(m.iconId, m.color)}
            >
            <Popup>
                <h3>{m.title}</h3>
                {m.subtitle && <h4>{m.subtitle}</h4>}
                {m.description && <p>{m.description}</p>}
            </Popup>
            </Marker>
        ))}
        </>
    );
}