import styles from './markerLayer.module.css';

import type { MarkerData } from "@data/Maps/Types";
import { MarkerState } from '@data/Maps/States';

import { Marker } from "react-leaflet";
import { createSvgIcon } from "./createSvgIcon";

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
                icon={createSvgIcon(
                    m.iconId,
                    m.color,
                    [styles.icon,
                    (m.state === MarkerState.Selected) ? styles.selected : null,
                    (m.state === MarkerState.Deactivated) ? styles.deactivated : null].join(' ').trim()
                )}
                eventHandlers={{ click: () => onMarkerClick(m) }}
                draggable={m.isDraggable}
                riseOnHover
            >
            </Marker>
        ))}
        </>
    );
}