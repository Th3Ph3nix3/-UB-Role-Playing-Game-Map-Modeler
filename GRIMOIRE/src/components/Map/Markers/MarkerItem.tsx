import styles from './markerItem.module.css';

import type { MarkerData } from '@data/Maps/MapsTypes.ts';

import React from 'react';
import L from 'leaflet';

import { Marker } from "react-leaflet";

import { createSvgIcon } from "./createSvgIcon.ts";

type MarkerItemProps = {
    marker: MarkerData,
    selected: boolean,
    deactivated: boolean,
    onSelect: (id: string) => void,
}

export const MarkerItem = React.memo(function MarkerItem({ marker, selected, deactivated, onSelect }: MarkerItemProps) {

    // Computing all styling aspect of the marker
    const icon = React.useMemo(() => {
        return createSvgIcon(
            marker.iconId,
            marker.title ?? "",
            marker.color,
            [
                styles.icon,
                selected ? styles.selected : null,
                deactivated ? styles.deactivated : null,
            ].join(" ").trim()
        );
    }, [marker.iconId, marker.title, marker.color, selected, deactivated]);

    // Click handler to avoid inline function, 
    // to make the component as stable as possible
    const handleClick = React.useCallback(() => {
        onSelect(marker.id);
    }, [onSelect, marker.id]);

    const handleDragend = React.useCallback((e: L.DragEndEvent) => {
        marker.position = e.target.getLatLng();
    }, []);
 
    return (
        <Marker
            position={ marker.position }
            icon={ icon }
            eventHandlers={{ 
                click: handleClick, 
                dragend: handleDragend,
            }}
            draggable={ selected }
            riseOnHover
        />
    );
});