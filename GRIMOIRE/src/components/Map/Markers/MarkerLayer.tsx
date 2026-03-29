import styles from './markerLayer.module.css';

import type { MarkerData } from '@data/Maps/Types';

import React from 'react';

import { Marker } from "react-leaflet";

import { MarkerStates } from '@data/Maps/States';

import { createSvgIcon } from "./createSvgIcon.ts";

type MarkerLayerProps = {
    markers: MarkerData[],
}

export function MarkerLayer({ markers }: MarkerLayerProps) {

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
                    [
                        styles.icon,
                        (marker.state === MarkerStates.SELECTED) ? styles.selected : null,
                        (marker.state === MarkerStates.DEACTIVATED) ? styles.deactivated : null
                    ].join(' ').trim()
                )}
                eventHandlers={{ 
                    // click: () => onMarkerClick(marker),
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