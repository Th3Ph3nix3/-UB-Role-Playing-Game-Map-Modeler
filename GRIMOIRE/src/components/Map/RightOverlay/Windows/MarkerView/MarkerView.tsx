import styles from '@components/Map/Modules/windows.module.css';
import './markerView.css';

import type { MarkerData } from '@data/Maps/MapsTypes';

import React from 'react';

import { Container } from "@components/Common/Containers/Containers";

export type MarkerViewProps = React.ComponentProps<'div'> & {
    selectedMarker: MarkerData | undefined,
};

export const MarkerView = React.memo(function MarkerView({ selectedMarker, ...remain }: MarkerViewProps) {

    return (
        <Container id='marker-view' direction="column" theme="bright-2" divise className={styles.Window} {...remain}>
            { selectedMarker?.title ? <label>{selectedMarker?.title}</label> : <div><label className="placeholder">Pas de titre</label></div> }
            { selectedMarker?.subtitle ? <label>{selectedMarker?.subtitle}</label> : <div><label className="placeholder">Pas de sous-titre</label></div> }
            { selectedMarker?.description ? <p>{selectedMarker?.description}</p> : <div><p className="placeholder">Pas de description</p></div> }
        </Container>
    )
});