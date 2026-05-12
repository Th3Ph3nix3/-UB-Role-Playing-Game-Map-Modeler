import styles from '@components/Map/Modules/windows.module.css';
import './mapsEditor.css';

import React from 'react';
import L from 'leaflet';

import { useMap } from 'react-leaflet';

import { Container } from "@components/Common/Containers/Containers";
import { InputFileField } from '@components/Common/InputFileFrame/InputFileField';
import { useOverlayContext } from '@components/Map/Overlay';

type MapsEditorProps = React.ComponentProps<'div'>;

export function MapsEditor({ ...remain }: MapsEditorProps) {

    // Leaflet hook to get the map instance.
    const map = useMap();

    // To change color with the mode
    const { isView } = useOverlayContext();

    // To set up the new image when a file is selected
    const handleMapImgChange = React.useCallback((file: File | null) => {
        if (!file) return;

        const url = URL.createObjectURL(file);

        // Temporary image to get dimensions
        const img = new Image();
        img.src = url;
        
        img.onload = () => {

            // Delete any other ImageLayer to ensure no error
            map.eachLayer((layer) => {
                if (layer instanceof L.ImageOverlay) {
                    map.removeLayer(layer);
                }
            });

            // Calculate the new bounds of the map based on the image size
            const bounds = new L.LatLngBounds([[0, 0], [img.height, img.width]]);

            L.imageOverlay(img.src, bounds).addTo(map);

            // Set the new bounds
            map.setMaxBounds(bounds);
            map.invalidateSize();

            // Reset the position of the camera to the new center of the map
            map.setView([img.height / 2, img.width / 2], 1);
        };
    }, [map]);

    return (
        <Container 
            id="maps-editor"
            direction='column' 
            theme={isView ? 'bright-2' : 'dark-2'} 
            divise 
            className={styles.Window} 
            {...remain}
        >
            <InputFileField
                onFileChange={handleMapImgChange}
            />
        </Container>
    )
}