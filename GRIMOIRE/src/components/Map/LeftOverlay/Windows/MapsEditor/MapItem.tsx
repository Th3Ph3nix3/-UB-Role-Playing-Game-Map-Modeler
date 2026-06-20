import styles from './mapsItem.module.css';

import type { MapData } from "@data/Maps/MapsTypes"

import React from 'react';

import useMapStore from "@components/Map/Stores/useMapStore";

import { IconButton } from "@components/Common/IconButton/IconButton";
import * as Icons from '@components/Common/SVG/index.ts';

type MapItemProps = React.ComponentProps<'div'> & {
    map: MapData
}

export default function MapItem({ map, ...remain }: MapItemProps) {

    const updateMapName = useMapStore(state => state.updateMapName);
    const removeMap = useMapStore(state => state.removeMap);
    const setSelectedMapId= useMapStore(state => state.setSelectedMapId);

    const [isSpan, setIsSpan] = React.useState<boolean>(true);

    // let clickTimer: ReturnType<typeof setTimeout> | null = null;

    // const handleClick = () => {
    //     console.log(clickTimer);
    //     if (clickTimer !== null) {
    //         clearTimeout(clickTimer);
    //         clickTimer = null;
    //         setIsSpan(prev => !prev);
    //     }
    //     else {
    //         setSelectedMapId(map.id);
    //         clickTimer = setTimeout(() => clickTimer = null, 250);
    //     }
    // };
    
    return (
        <div
            { ...remain }
            key={ map.id }
            className={ styles.mapDisplayItem }
            onClick={ () => setSelectedMapId(map.id) }
        >
            <img
                src={ map.url }
                alt={ [map.name, 'preview'].join(" ").trim() }
            />
            
            { isSpan ?
            <span>{ map.name }</span>
            :
            <input 
                value={ map.name }
                placeholder='A new name...'
                onChange={ e => updateMapName(e.target.value, map.id) }
                autoFocus
            />
            }

            <IconButton
                onClick={ () => removeMap(map.id) }
            >
                <Icons.Delete />
            </IconButton>
        </div>
    )
}