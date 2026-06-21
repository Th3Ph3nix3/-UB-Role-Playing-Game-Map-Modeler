import './leftTopbar.css';

import type { LeftWindowStates } from '@data/Maps/MapsTypes.tsx';

import React from 'react';

import { useNavigate } from 'react-router-dom';

import { useOverlayContext } from '@components/Map/Overlay';
import { Container, ContainerPart } from '@components/Common/Containers/Containers.tsx';
import { IconButton } from '@components/Common/IconButton/IconButton.tsx';
import * as Icons from '@components/Common/SVG/index.ts';


type TopbarProps = React.ComponentProps<'div'> & {
    leftWindowState: LeftWindowStates
    setLeftWindowState: (newState: LeftWindowStates) => void,
}

export default function LeftTopbar({ leftWindowState, setLeftWindowState, ...remain }: TopbarProps) {

    const { isView, switchIsTooltip, getTooltipHandlers } = useOverlayContext();

    const navigate = useNavigate();

    function switchLeftWindowState (newState: LeftWindowStates) {
        if (newState === leftWindowState) setLeftWindowState('CLOSED');
        else setLeftWindowState(newState);
    };

    return (
        <div id='left-topbar' { ...remain }>

            <Container id='homebar' direction='row' theme={ isView ? 'bright-1' : 'dark-2' }>
                <ContainerPart direction='row'>
                    <IconButton
                        {...getTooltipHandlers("Get back to the lobby")}
                        onClick={ () => navigate('/lobby') }
                    >
                        <Icons.Home /></IconButton>
                    <IconButton
                        {...getTooltipHandlers("Parameter menu")}
                        switched={ leftWindowState === 'PARAM' }
                        onClick={ () => switchLeftWindowState('PARAM') }
                    >
                        <Icons.Setting /></IconButton>
                    <IconButton
                        {...getTooltipHandlers("Help menu")}
                        switched={ leftWindowState === 'HELP' }
                        onClick={ () => { switchLeftWindowState('HELP'); switchIsTooltip(); } }
                    >
                        <Icons.Help /></IconButton>
                </ContainerPart>
            </Container>

            <Container id='layerbar' direction='row' theme={ isView ? 'bright-2' : 'dark-1' }>
                <ContainerPart direction='row'>
                    <IconButton 
                        {...getTooltipHandlers("Markers menu")}
                        switched={ leftWindowState === 'MARKERS' }
                        onClick={ () => switchLeftWindowState('MARKERS') }
                    >
                        <Icons.Marker /></IconButton>
                    <IconButton 
                        {...getTooltipHandlers("Workspace menu")}
                        isSwitch
                    >
                        <Icons.Workplace /></IconButton>
                    <IconButton
                        {...getTooltipHandlers("Maps menu")}
                        switched={ leftWindowState === 'MAPS' } 
                        onClick={ () => switchLeftWindowState('MAPS') }
                    >
                        <Icons.Map /></IconButton>
                </ContainerPart>
            </Container>

        </div>
    );
}