import './topbar.css';

import { LeftWindowStates, RightWindowStates } from '@data/Maps/States';

import React from 'react';

import { useNavigate } from 'react-router-dom';

import { Container, ContainerPart } from '@components/Common/Containers/Containers.tsx';
import { IconButton } from '@components/Common/IconButton/IconButton.tsx';
import { ToggleButton } from '@components/Common/ToggleButton/ToggleButton';
import { Animate } from '@components/Common/Animation/Animate';
import * as Icons from '@components/Common/SVG/index.ts'; 

type TopbarProps = React.ComponentProps<'div'> & {
    viewProps: {
        isView: boolean,
        switchIsView: () => void,
    }
    leftWindowProps: {
        leftWindowState: LeftWindowStates,
        setLeftWindowState: (newState: LeftWindowStates) => void,
    },
    rightWindowProps: {
        rightWindowState: RightWindowStates,
        setRightWindowState: (newState: RightWindowStates) => void,
    }
}

export function Topbar({ viewProps, leftWindowProps, rightWindowProps, ...remain }: TopbarProps) {

    const { isView, switchIsView } = viewProps;
    const { leftWindowState, setLeftWindowState } = leftWindowProps;
    const { rightWindowState, setRightWindowState } = rightWindowProps;

    const navigate = useNavigate();

    const switchLeftWindowState = React.useCallback((newState: LeftWindowStates) => {
        if (newState === leftWindowState) setLeftWindowState(LeftWindowStates.CLOSED);
        else setLeftWindowState(LeftWindowStates.MAPS);
    }, [leftWindowState]);

    return (
        <div id='topbar' { ...remain }>

            <Container id='homebar' direction='row' theme={ isView ? 'bright-1' : 'dark-2' }>
                <ContainerPart direction='row'>
                    <IconButton onClick={ () => navigate('/lobby') }>
                        <Icons.Home /></IconButton>
                    <IconButton isSwitch>
                        <Icons.Setting /></IconButton>
                    <IconButton isSwitch>
                        <Icons.Help /></IconButton>
                </ContainerPart>
            </Container>

            <Container id='layerbar' direction='row' theme={ isView ? 'bright-2' : 'dark-1' }>
                <ContainerPart direction='row'>
                    <IconButton isSwitch>
                        <Icons.Marker /></IconButton>
                    <IconButton isSwitch>
                        <Icons.Workplace /></IconButton>
                    <IconButton 
                        switched={ leftWindowState === LeftWindowStates.MAPS } 
                        onClick={() => switchLeftWindowState(LeftWindowStates.MAPS)}
                    >
                        <Icons.Map /></IconButton>
                </ContainerPart>
            </Container>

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