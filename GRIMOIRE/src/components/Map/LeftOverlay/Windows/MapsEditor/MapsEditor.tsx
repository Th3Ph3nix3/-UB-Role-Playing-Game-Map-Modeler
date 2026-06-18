import styles from '@components/Map/Modules/windows.module.css';
import './mapsEditor.css';

import React from 'react';

import { useOverlayContext } from '@components/Map/Overlay';

import { useMapStore } from '@components/Map/Stores/useMapStore';

import { Container, ContainerPart } from "@components/Common/Containers/Containers";
import { InputFileField } from '@components/Common/InputFileFrame/InputFileField';
import { IconButton } from '@components/Common/IconButton/IconButton';
import * as Icons from '@components/Common/SVG/index.ts';

type MapsEditorProps = React.ComponentProps<'div'>;

export function MapsEditor({ ...remain }: MapsEditorProps) {

    ////////////// CONTEXT //////////////

    // To change color with the mode
    const { isView } = useOverlayContext();

    ////////////// STORE //////////////

    const maps = useMapStore(state => state.mapsData);
    const addMap = useMapStore(state => state.addMap);
    const removeMap = useMapStore(state => state.removeMap);
    const setSelectedMapId= useMapStore(state => state.setSelectedMapId);

    return (
        <Container id="maps-editor" direction='column' theme={ isView ? 'bright-2' : 'dark-2' } divise className={ styles.Window } { ...remain }>
            <ContainerPart direction='row' className='addMapPart'>
                <InputFileField
                    onFileChange={ addMap }
                />
                <span>Add a new map</span>
            </ContainerPart>

            <ContainerPart direction='column' className='mapListPart'>
                {maps.map(map => (
                    <div 
                        key={map.id}
                        className='mapDisplayItem'
                        onClick={ () => setSelectedMapId(map.id) }
                    >
                        <img
                            src={ map.url }
                            alt={ [map.name, 'preview'].join(" ").trim() }
                        />
                        <span>{map.name}</span>
                        <IconButton
                            onClick={ () => removeMap(map.id) }
                        >
                            <Icons.Delete />
                        </IconButton>
                    </div>
                ))}
            </ContainerPart>
        </Container>
    )
}