import styles from '../windows.module.css';
import './mapsEditor.css';

import type { ComponentProps } from 'react';

import { Container } from "@components/Common/Containers/Containers";

type MapsEditorProps = ComponentProps<'div'> & {
    isView: boolean,
}

export function MapsEditor({ isView, ...remain }: MapsEditorProps) {
    return (
        <Container direction='column' theme={isView ? 'bright-2' : 'dark-2'} divise className={styles.Window} {...remain}>
            <input type="file" accept=".jpg, .jpeg, .png" />
        </Container>
    )
}