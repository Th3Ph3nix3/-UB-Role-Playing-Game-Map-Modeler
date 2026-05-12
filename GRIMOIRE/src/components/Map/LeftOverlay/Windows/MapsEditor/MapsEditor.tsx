import styles from '@components/Map/Modules/windows.module.css';
import './mapsEditor.css';

import React from 'react';
import L from 'leaflet';

import { useMap } from 'react-leaflet';

import { Container, ContainerPart } from "@components/Common/Containers/Containers";
import { InputFileField } from '@components/Common/InputFileFrame/InputFileField';
import { useOverlayContext } from '@components/Map/Overlay';
import { IconButton } from '@components/Common/IconButton/IconButton';
import * as Icons from '@components/Common/SVG/index.ts';

type MapItem = {
    id: string;
    name: string;
    url: string;
    width: number;
    height: number;
    bounds: L.LatLngBounds;
};

type MapsEditorProps = React.ComponentProps<'div'>;

export function MapsEditor({ ...remain }: MapsEditorProps) {

    ////////////// HOOK & CONTEXT //////////////

    // Leaflet hook to get the map instance.
    const map = useMap();

    // To change color with the mode
    const { isView } = useOverlayContext();

    ////////////// MAP LIST //////////////

    const [maps, setMaps] = React.useState<MapItem[]>([]);
    const [activeMapId, setActiveMapId] = React.useState<string | null>(null);

    /**
     * Method that add the maps inputed from the InputFileField
     */
    const addMaps = React.useCallback((files: FileList | null) => {
        if (!files) return;

        Array.from(files).forEach(file => {
            const url = URL.createObjectURL(file);

            const img = new Image();
            img.src = url;

            img.onload = () => {
                const id = crypto.randomUUID();
                const bounds = new L.LatLngBounds([[0, 0], [img.height, img.width]]);

                const item: MapItem = {
                    id,
                    name: file.name,
                    url,
                    width: img.width,
                    height: img.height,
                    bounds,
                };

                setMaps(prev => [...prev, item]);
                setActiveMapId(prev => prev ?? id);
            };
        });
    }, []);

    const activeMap = maps.find(m => m.id === activeMapId);

    /**
     * Method that delete the map by the id passed in param
     */
    const deleteMap = React.useCallback((id: string) => {
        setMaps(prev => {
            const removed = prev.find(m => m.id === id);
            if (removed) URL.revokeObjectURL(removed.url);

            const next = prev.filter(m => m.id !== id);

            setActiveMapId(current => current === id ? (next[0]?.id ?? null) : current);

            return next;
        });
    }, []);

    ////////////// useEffect //////////////

    // Update the ImageOverlay Image and so
    // update the image displayed as a map
    React.useEffect(() => {
        
        // Cleans the map of any layer to avoid conflict
        map.eachLayer(layer => {
            if (layer instanceof L.ImageOverlay) {
                map.removeLayer(layer);
            }
        });

        if (!activeMap) return;

        L.imageOverlay(activeMap.url, activeMap.bounds).addTo(map);

        map.setMaxBounds(activeMap.bounds);
        map.invalidateSize();
        map.fitBounds(activeMap.bounds);
    }, [activeMap, map]);

    return (
        <Container id="maps-editor" direction='column' theme={ isView ? 'bright-2' : 'dark-2' } divise className={ styles.Window } { ...remain }>
            <ContainerPart direction='row' className='addMapPart'>
                <InputFileField
                    onFileChange={ addMaps }
                />
                <span>Add a new map</span>
            </ContainerPart>

            <ContainerPart direction='column' className='mapListPart' divise>
                {maps.map(map => (
                    <div 
                        key={map.id}
                        className='mapDisplayItem'
                        onClick={ () => setActiveMapId(map.id) }
                    >
                        <img
                            src={ map.url }
                            alt={ [map.name, 'previw'].join(" ").trim() }
                        />
                        <span>{map.name}</span>
                        <IconButton
                            onClick={ () => deleteMap(map.id) }
                        >
                            <Icons.Delete />
                        </IconButton>
                    </div>
                ))}
            </ContainerPart>
        </Container>
    )
}