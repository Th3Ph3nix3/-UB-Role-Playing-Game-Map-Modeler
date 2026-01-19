import styles from './markerLayer.module.css';

import React from 'react';
import { Marker } from "react-leaflet";

import type { MarkerData } from "@data/Maps/Types";
import { MarkerStates } from '@data/Maps/States';

import { useInputContext, useMapContext } from '@components/Maps/MapsProvider';

import { createSvgIcon } from "./createSvgIcon";

export function MarkerLayer() {

    const { selectedMarkerId, setSelectedMarkerId } = useInputContext();
    const { markers, setMarkerDraft } = useMapContext();

    const onMarkerClick = React.useCallback((marker: MarkerData) => {
        const { id, position, isDraggable, state, ...extracted } = marker;

        if (id === selectedMarkerId) {
            marker.state = MarkerStates.Idle;
            marker.isDraggable = false;
            setSelectedMarkerId(null);
            return;
        }

        setSelectedMarkerId(id);
        setMarkerDraft(extracted);

    }, [selectedMarkerId]);

    return (
        <>
            {markers.map(marker => (
                <Marker
                    key={marker.id}
                    position={marker.position}
                    icon={createSvgIcon(
                        marker.iconId,
                        marker.title ?? '',
                        marker.color,
                        [styles.icon,
                        (marker.state === MarkerStates.Selected) ? styles.selected : null,
                        (marker.state === MarkerStates.Deactivated || marker.state === MarkerStates.Created) ? styles.deactivated : null].join(' ').trim()
                    )}
                    eventHandlers={{
                        click: () => onMarkerClick(marker),
                        dragend: e => marker.position = e.target.getLatLng(),
                    }}
                    draggable={marker.isDraggable}
                    riseOnHover
                >
                </Marker>
            ))}
        </>
    );
}