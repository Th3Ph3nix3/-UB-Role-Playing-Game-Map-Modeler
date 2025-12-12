import styles from './markerLayer.module.css';

import type { MarkerData } from "@data/Maps/Types";
import { MarkerStates } from '@data/Maps/States';

import { Marker } from "react-leaflet";
import { createSvgIcon } from "./createSvgIcon";

type MarkerLayerProps = {
    markers: MarkerData[],
    onMarkerClick(m: MarkerData): void,
}

export function MarkerLayer({ markers, onMarkerClick }: MarkerLayerProps) {

    return (
        <>
        {markers.map(m => (
            <Marker
                key={m.id}
                position={m.position}
                icon={createSvgIcon(
                    m.iconId,
<<<<<<< Updated upstream
                    m.title ?? '',
=======
                    m.title,
>>>>>>> Stashed changes
                    m.color,
                    [styles.icon,
                    (m.state === MarkerStates.Selected) ? styles.selected : null,
                    (m.state === MarkerStates.Deactivated) ? styles.deactivated : null].join(' ').trim()
                )}
                eventHandlers={{ 
                    click: () => onMarkerClick(m),
                    dragend: e => m.position = e.target.getLatLng(),
                 }}
                draggable={m.isDraggable}
                riseOnHover
            >
            </Marker>
        ))}
        </>
    );
}