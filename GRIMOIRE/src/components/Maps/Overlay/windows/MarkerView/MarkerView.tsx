import './markerView.css';

import type { ComponentProps } from 'react';

import { Container } from "@components/Common/Containers/Containers";
import { useMapContext } from '@components/Maps/MapsProvider';

export type MarkerViewProps = ComponentProps<'div'>;

export function MarkerView({ ...remain }: MarkerViewProps) {

    const { markerDraft } = useMapContext();

    return (
        <Container direction="column" theme="bright-2" divise {...remain}>
            { markerDraft.title ? <label>{markerDraft.title}</label> : <div><label className="placeholder">Pas de titre</label></div> }
            { markerDraft.subtitle ? <label>{markerDraft.subtitle}</label> : <div><label className="placeholder">Pas de sous-titre</label></div> }
            { markerDraft.description ? <p>{markerDraft.description}</p> : <div><p className="placeholder">Pas de description</p></div> }
        </Container>
    )
}