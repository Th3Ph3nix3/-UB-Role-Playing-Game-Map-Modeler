import styles from '../windows.module.css';
import './mapsEditor.css';

import type { ComponentProps } from 'react';
import { v4 as uuid } from 'uuid';

import { Container } from "@components/Common/Containers/Containers";
import { useMapContext } from '@components/Maps/MapsProvider';
import { InputFileField } from '@components/Common/InputFileFrame/InputFileField';

type MapsEditorProps = ComponentProps<'div'> & {
    isView: boolean,
}

export function MapsEditor({ isView, ...remain }: MapsEditorProps) {

    const { setMapImg } = useMapContext();

    const handleMapImgChange = (file: File | null) => {
        if (file) {
            const mapImgURL = URL.createObjectURL(file);
            setMapImg({ id: uuid().toString(), name: file.name, url: mapImgURL });
        }
    }

    return (
        <Container direction='column' theme={isView ? 'bright-2' : 'dark-2'} divise className={styles.Window} {...remain}>
            <InputFileField
                onFileChange={handleMapImgChange}
            />
        </Container>
    )
}