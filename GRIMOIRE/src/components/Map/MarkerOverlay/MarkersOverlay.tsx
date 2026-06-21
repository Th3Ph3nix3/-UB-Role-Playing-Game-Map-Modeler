import React from 'react';

import useMarkerStore from '@components/Map/Stores/useMarkerStore';

import { MarkerItem } from '@components/Map/MarkerOverlay/MarkerItem';

export const MarkersOverlay = React.memo(() => {

    const markers = useMarkerStore(state => state.markersData);
    const selectedMarkerId = useMarkerStore(state => state.selectedMarkerId);

    return (
        <>
        {markers.map((marker) => (
            <MarkerItem 
                key={ marker.id }
                marker={ marker }
                selected={ selectedMarkerId === marker.id }
            />
        ))}
        </>
    );
})