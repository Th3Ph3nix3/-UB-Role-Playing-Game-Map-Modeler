import type { MarkerData } from '@data/Maps/MapsTypes';

import React from 'react';

import { MarkerItem } from './MarkerItem';

type MarkerLayerProps = {
    markers: MarkerData[],
    selectedId: string,
    setSelectedId: (selectedId: string | ((prev: string) => string)) => void,
}

export const MarkerLayer = React.memo(({ markers, selectedId, setSelectedId }: MarkerLayerProps) => {

    // Click handler to easily manage the selectedId state
    // If the Id is the same already selected, reset it
    // If not set the new Id
    const handleClick = React.useCallback((clickedId: string) => {
        setSelectedId(prev => (prev === clickedId ? "" : clickedId));
    },[setSelectedId]);

    return (
        <>
        {markers.map(marker => (
            <MarkerItem
                key={ marker.id }
                marker={ marker }
                selected={ marker.id === selectedId }
                deactivated={ selectedId === "deactivated" }
                onSelect={ handleClick }
            />
        ))}
        </>
    );
});