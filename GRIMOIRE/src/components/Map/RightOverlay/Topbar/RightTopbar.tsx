import './rightTopbar.css';

import type { RightWindowStates } from '@data/Maps/MapsTypes';
import type { HistoryMethods } from '@hooks/Maps/useMapHistory';

import React from 'react';

import { Container, ContainerPart } from '@components/Common/Containers/Containers.tsx';
import { IconButton } from '@components/Common/IconButton/IconButton.tsx';
import { ToggleButton } from '@components/Common/ToggleButton/ToggleButton';
import { Animate } from '@components/Common/Animation/Animate';
import { useViewContext } from '@components/Map/Overlay';
import * as Icons from '@components/Common/SVG/index.ts'; 

type TopbarProps = React.ComponentProps<'div'> & {
    rightWindowState: RightWindowStates,
    setRightWindowState: (newState: RightWindowStates) => void,
    undo: HistoryMethods['undo'],
    redo: HistoryMethods['redo'],
}

export function RightTopbar({ rightWindowState, setRightWindowState, undo, redo, ...remain }: TopbarProps) {

    const { isView, switchIsView } = useViewContext();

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
                            onClick={ undo }
                        >
                            <Icons.BackArrow /></IconButton>
                        <IconButton
                            onClick={ redo }
                        >
                            <Icons.ForthArrow /></IconButton>
                    </ContainerPart>
                    <ContainerPart direction='row'>
                        <IconButton 
                            switched={ rightWindowState === 'CURSOR' }
                            onClick={ () => setRightWindowState('CURSOR') }
                        >
                            <Icons.Cursor />
                        </IconButton>
                        <IconButton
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