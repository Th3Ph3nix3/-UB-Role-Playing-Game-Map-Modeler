import './rightTopbar.css';

import { RightWindowStates } from '@data/Maps/MapsStates';

import React from 'react';

import { Container, ContainerPart } from '@components/Common/Containers/Containers.tsx';
import { IconButton } from '@components/Common/IconButton/IconButton.tsx';
import { ToggleButton } from '@components/Common/ToggleButton/ToggleButton';
import { Animate } from '@components/Common/Animation/Animate';
import { useViewContext } from '@components/Map/Overlay';
import * as Icons from '@components/Common/SVG/index.ts'; 

type TopbarProps = React.ComponentProps<'div'> & {
    rightWindowProps: {
        rightWindowState: RightWindowStates,
        setRightWindowState: (newState: RightWindowStates) => void,
    }
}

export function RightTopbar({ rightWindowProps, ...remain }: TopbarProps) {

    const { isView, switchIsView } = useViewContext();

    const { rightWindowState, setRightWindowState } = rightWindowProps;

    return (
        <div id='right-topbar' { ...remain }>

            <div id='toolbar'>
            <Animate 
                show={ !isView } 
                animation={{ from: { transform: 'translateX(120%)' }, to: { transform: 'translateX(0%)' }, in: '500ms' }}
            >
                <Container direction='row' theme='dark-1' divise>
                    <ContainerPart direction='row'>
                        <IconButton>
                            <Icons.BackArrow /></IconButton>
                        <IconButton>
                            <Icons.ForthArrow /></IconButton>
                    </ContainerPart>
                    <ContainerPart direction='row'>
                        <IconButton 
                            switched={ rightWindowState === RightWindowStates.CURSOR }
                            onClick={ () => setRightWindowState(RightWindowStates.CURSOR) }
                        >
                            <Icons.Cursor />
                        </IconButton>
                        <IconButton
                            switched={ rightWindowState === RightWindowStates.MARKER }
                            onClick={ () => setRightWindowState(RightWindowStates.MARKER) }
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