import styles from '@components/Map/Modules/windows.module.css';
import './markersList.css';

import React from 'react';

import { useOverlayContext } from '@components/Map/Overlay';

import useMarkerStore from '@components/Map/Stores/useMarkerStore';

import { Container } from "@components/Common/Containers/Containers";
import MarkerListItem from '@components/Map/LeftOverlay/Windows/MarkersList/MarkerListItem';

type MarkersListProps = React.ComponentProps<'div'>;

export default function MarkersList({ ...remain }: MarkersListProps) {

    ////////////// CONTEXT //////////////

    // To change color with the mode
    const { isView } = useOverlayContext();

    ////////////// STORE //////////////

    const markers = useMarkerStore(state => state.markersData);

    return (
        <Container direction='column' theme={ isView ? 'bright-2' : 'dark-2' } divise className={ styles.Window } { ...remain }>
            { markers.length > 0 ? 
            markers.map(marker => (
                <MarkerListItem 
                    key={ marker.id }
                    marker={ marker }
                />
            ))
            :
            <span>No marker on this map!</span>
            }
        </Container>
    )
}