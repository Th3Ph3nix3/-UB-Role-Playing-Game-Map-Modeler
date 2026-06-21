import styles from './markerListItem.module.css';

import type { MarkerData } from '@data/Maps/MapsTypes';

import React from 'react';

import { ICONS } from '@data/Maps/DisplayData';

import useMarkerStore from '@components/Map/Stores/useMarkerStore';

import { IconPreview } from '@components/Map/RightOverlay/Windows/IconPreview';
import { IconButton } from "@components/Common/IconButton/IconButton";
import * as Icons from '@components/Common/SVG/index.ts';

type MarkerItemProps = React.ComponentProps<'div'> & {
    marker: MarkerData
}

export default function MarkerListItem({ marker, ...remain }: MarkerItemProps) {

    const setSelectedMarkerId = useMarkerStore(state => state.setSelectedMarkerId);
    const removeMarker = useMarkerStore(state => state.removeMarker);

    const markerIcon = React.useMemo(() => ICONS.find(icon => icon.id === marker.iconId) ?? ICONS[0], [marker.iconId]);
    const markerTitle = marker.title ? marker.title : 'No title';

    return (
        <div
            { ...remain }
            key={ marker.id }
            className={ styles.markerListItem }
            onClick={ () => setSelectedMarkerId(marker.id) }
        >
            <IconPreview
                Icon={ markerIcon.SVG }
                color = { marker.color }
                lightSwitch={ false }
                baseLightMode='light'
            />
            
            <span>{ markerTitle }</span>

            <IconButton
                onClick={ () => removeMarker(marker.id) }
            >
                <Icons.Delete />
            </IconButton>
        </div>
    )
}