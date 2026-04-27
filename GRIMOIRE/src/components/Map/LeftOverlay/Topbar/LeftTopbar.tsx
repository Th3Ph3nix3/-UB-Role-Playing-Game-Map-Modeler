import './leftTopbar.css';

import type { LeftWindowStates } from '@data/Maps/MapsTypes.tsx';

import React from 'react';

import { useNavigate } from 'react-router-dom';

import { Container, ContainerPart } from '@components/Common/Containers/Containers.tsx';
import { IconButton } from '@components/Common/IconButton/IconButton.tsx';
import { useViewContext } from '@components/Map/Overlay';
import * as Icons from '@components/Common/SVG/index.ts';


type TopbarProps = React.ComponentProps<'div'> & {
    leftWindowState: LeftWindowStates
    setLeftWindowState: (newState: LeftWindowStates) => void,
}

export function LeftTopbar({ leftWindowState, setLeftWindowState, ...remain }: TopbarProps) {

    const { isView } = useViewContext()

    const navigate = useNavigate();

    function switchLeftWindowState (newState: LeftWindowStates) {
        if (newState === leftWindowState) setLeftWindowState('CLOSED');
        else setLeftWindowState(newState);
    };

    return (
        <div id='left-topbar' { ...remain }>

            <Container id='homebar' direction='row' theme={ isView ? 'bright-1' : 'dark-2' }>
                <ContainerPart direction='row'>
                    <IconButton onClick={ () => navigate('/lobby') }>
                        <Icons.Home /></IconButton>
                    <IconButton isSwitch>
                        <Icons.Setting /></IconButton>
                    <IconButton isSwitch
                        switched={ leftWindowState === 'INFO' }
                        onClick={ () => switchLeftWindowState('INFO') }
                    >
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
                        switched={ leftWindowState === 'MAPS' } 
                        onClick={ () => switchLeftWindowState('MAPS') }
                    >
                        <Icons.Map /></IconButton>
                </ContainerPart>
            </Container>

        </div>
    );
}