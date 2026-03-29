import styles from '../windows.module.css';
import './mapsEditor.css';

import type { MapImageData } from '@data/Maps/Types';

import React from 'react';

import { v4 as uuid } from 'uuid';

import { Container } from "@components/Common/Containers/Containers";
import { InputFileField } from '@components/Common/InputFileFrame/InputFileField';

type MapsEditorProps = React.ComponentProps<'div'> & {
    isView: boolean,
    setMapImage: (newImage: MapImageData) => void
}

export function MapsEditor({ isView, setMapImage, ...remain }: MapsEditorProps) {

    const handleMapImgChange = React.useCallback((file: File | null) => {
        if (!file) return;

        const url = URL.createObjectURL(file);

        // Temporary image to get dimensions
        const img = new Image();
        img.src = url;
        
        img.onload = () => {
            setMapImage({
                id: uuid().toString(), 
                name: file.name,
                url: url,
                width: img.width,
                height: img.height
            });
        };
    }, []);

    return (
        <Container direction='column' theme={isView ? 'bright-2' : 'dark-2'} divise className={styles.Window} {...remain}>
            <InputFileField
                onFileChange={handleMapImgChange}
            />
        </Container>
    )
}