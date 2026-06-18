import styles from './markerItem.module.css';

import type { MarkerData } from '@data/Maps/MapsTypes.ts';

import React from 'react';
import L from 'leaflet';

import { Marker } from "react-leaflet";

import useMarkerStore from '../Stores/useMarkerStore.ts';

import { createSvgIcon } from "./createSvgIcon.ts";

type MarkerItemProps = {
    marker: MarkerData,
    selected: boolean,
}

export const MarkerItem = React.memo(({ marker, selected }: MarkerItemProps) => {

    const deactivated = useMarkerStore(state =>state.areMarkersDeactivated);
    const setSelectedMarkerId = useMarkerStore(state => state.setSelectedMarkerId);
    const updateMarker = useMarkerStore(state => state.updateMarker);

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
        setSelectedMarkerId(marker.id);
    }, [marker.id, setSelectedMarkerId]);

    const handleDragend = React.useCallback((e: L.DragEndEvent) => {
        updateMarker({ position: e.target.getLatLng() }, marker.id);
    }, [marker.id, updateMarker]);
    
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