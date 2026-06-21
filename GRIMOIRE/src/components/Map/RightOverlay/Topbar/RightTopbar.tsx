import './rightTopbar.css';

import type { RightWindowStates } from '@data/Maps/MapsTypes';

import React from 'react';

import useMarkerStore from '@components/Map/Stores/useMarkerStore';

import { useOverlayContext } from '@components/Map/Overlay';
import { Container, ContainerPart } from '@components/Common/Containers/Containers.tsx';
import { IconButton } from '@components/Common/IconButton/IconButton.tsx';
import { ToggleButton } from '@components/Common/ToggleButton/ToggleButton';
import { Animate } from '@components/Common/Animation/Animate';
import * as Icons from '@components/Common/SVG/index.ts'; 

type TopbarProps = React.ComponentProps<'div'> & {
    rightWindowState: RightWindowStates,
    setRightWindowState: (newState: RightWindowStates) => void,
}

export function RightTopbar({ rightWindowState, setRightWindowState, ...remain }: TopbarProps) {

    /////////////////// CONTEXT ///////////////////

    const { isView, switchIsView, getTooltipHandlers } = useOverlayContext();

    /////////////////// STORE ///////////////////

    const undo = useMarkerStore(state =>state.undo);
    const redo = useMarkerStore(state =>state.redo);

    /////////////////// STATE ///////////////////

    return (
        <div id='right-topbar' { ...remain }>

            <div id='toolbar'>
            <Animate 
                show={ !isView } 
                animation={{ from: { transform: 'translateX(120%)' }, to: { transform: 'translateX(0%)' }, in: '500ms' }}
            >
                <Container direction='row' theme='dark-1' divise>
                    <ContainerPart direction='row'>
                        <IconButton
                            {...getTooltipHandlers("Undo the last action")}
                            onClick={ undo }
                        >
                            <Icons.BackArrow /></IconButton>
                        <IconButton
                            {...getTooltipHandlers("Redo the last action")}
                            onClick={ redo }
                        >
                            <Icons.ForthArrow /></IconButton>
                    </ContainerPart>
                    <ContainerPart direction='row'>
                        <IconButton 
                            {...getTooltipHandlers("Modifing cursor tool")}
                            switched={ rightWindowState === 'CURSOR' }
                            onClick={ () => setRightWindowState('CURSOR') }
                        >
                            <Icons.Cursor />
                        </IconButton>
                        <IconButton
                            {...getTooltipHandlers("Marker creating tool")}
                            switched={ rightWindowState === 'MARKER' }
                            onClick={ () => setRightWindowState('MARKER') }
                        >
                            <Icons.Add />
                        </IconButton>
                    </ContainerPart>
                </Container>
            </Animate>
            </div>

            <Container id='switchbar' direction='row' theme={ isView ? 'bright-1' : 'dark-2' }>
                <ToggleButton 
                    className='toggle'
                    onCheckedChange={ switchIsView }
                />
            </Container>

        </div>
    )
}