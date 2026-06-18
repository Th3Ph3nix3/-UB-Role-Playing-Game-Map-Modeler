import styles from '@components/Map/Modules/windows.module.css';
import './markerView.css';

import React from 'react';

import useMarkerStore from '@components/Map/Stores/useMarkerStore';

import { Container } from "@components/Common/Containers/Containers";

export type MarkerViewProps = React.ComponentProps<'div'>;

export const MarkerView = React.memo(function MarkerView({ ...remain }: MarkerViewProps) {

    const selectedMarker = useMarkerStore(state => state.getSelectedMarker());

    return (
        <Container id='marker-view' direction="column" theme="bright-2" divise className={styles.Window} {...remain}>
            { selectedMarker?.title ? <label>{selectedMarker?.title}</label> : <div><label className="placeholder">Pas de titre</label></div> }
            { selectedMarker?.subtitle ? <label>{selectedMarker?.subtitle}</label> : <div><label className="placeholder">Pas de sous-titre</label></div> }
            { selectedMarker?.description ? <p>{selectedMarker?.description}</p> : <div><p className="placeholder">Pas de description</p></div> }
        </Container>
    )
});