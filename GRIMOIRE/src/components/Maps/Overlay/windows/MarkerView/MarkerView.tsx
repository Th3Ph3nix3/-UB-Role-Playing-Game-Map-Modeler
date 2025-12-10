import './markerView.css';

import type { ComponentProps } from "react";

import type { MarkerDraftData } from "@data/Maps/Types";

import { Container } from "@components/Common/Containers/Containers";

export type MarkerViewProps = ComponentProps<'div'> & {
    marker: Omit<MarkerDraftData, 'color' | 'iconId'>,
}

export function MarkerView({ marker, ...remain}: MarkerViewProps) {
    return (
        <Container direction="column" theme="bright-2" divise {...remain}>
            {marker.title ? <label>{marker.title}</label> : <div><label className="placeholder">Pas de titre</label></div>}
            {marker.subtitle ? <label>{marker.subtitle}</label> : <div><label className="placeholder">Pas de sous-titre</label></div>}
            {marker.description ? <p>{marker.description}</p> : <div><p className="placeholder">Pas de description</p></div>}
        </Container>
    )
}