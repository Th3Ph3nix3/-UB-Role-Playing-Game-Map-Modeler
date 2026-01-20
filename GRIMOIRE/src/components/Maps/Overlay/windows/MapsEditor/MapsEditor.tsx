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

    const { uploadMapImage } = useMapContext();

    const handleMapImgChange = async (file: File | null) => {
        if (file) {
            if (file.size > 5 * 1024 * 1024) {  // 5MB
                alert('Image trop lourde (max 5MB)');
                return;
            }
            try {
                await uploadMapImage(file);
            } catch (error) {
                console.error(' Upload échoué:', error);
            }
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