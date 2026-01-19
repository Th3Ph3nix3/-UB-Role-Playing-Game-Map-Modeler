import './topbar.css';

import React from 'react';
import { useNavigate } from 'react-router-dom';

import { LeftWindowStates, RightWindowStates } from '@data/Maps/States';

import { Container, ContainerPart } from '@components/Common/Containers/Containers.tsx';
import { IconButton } from '@components/Common/IconButton/IconButton.tsx';
import { ToggleButton } from '@components/Common/ToggleButton/ToggleButton';
import { Animate } from '@components/Common/Animation/Animate';
import { useOverlayContext } from '@components/Maps/MapsProvider';
import * as Icons from '@components/Common/SVG/index.ts';

export function Topbar({ ...remain }: React.ComponentProps<'div'>) {

    const navigate = useNavigate();

    const { isView, switchIsView, leftWindowState, setLeftWindowState, rightWindowState, setRightWindowState } = useOverlayContext();

    return (
        <div id='topbar' {...remain}>
            <Container id='homebar' direction='row' theme={isView ? 'bright-1' : 'dark-2'}>
                <ContainerPart direction='row'>
                    <IconButton onClick={() => navigate('/lobby')}>
                        <Icons.Home /></IconButton>
                    <IconButton 
                        switched={leftWindowState === LeftWindowStates.Settings}
                        onClick={() => {
                            if (leftWindowState === LeftWindowStates.Settings) setLeftWindowState(LeftWindowStates.None);
                            else setLeftWindowState(LeftWindowStates.Settings);
                        }}
                    >
                        <Icons.Setting /></IconButton>
                    <IconButton 
                        switched={leftWindowState === LeftWindowStates.Help}
                        onClick={() => {
                            if (leftWindowState === LeftWindowStates.Help) setLeftWindowState(LeftWindowStates.None);
                            else setLeftWindowState(LeftWindowStates.Help);
                        }}
                    >
                        <Icons.Help /></IconButton>
                </ContainerPart>
            </Container>
            <Container id='layerbar' direction='row' theme={isView ? 'bright-2' : 'dark-1'}>
                <ContainerPart direction='row'>
                    <IconButton
                        switched={leftWindowState === LeftWindowStates.Markers}
                        onClick={() => {
                            if (leftWindowState === LeftWindowStates.Markers) setLeftWindowState(LeftWindowStates.None);
                            else setLeftWindowState(LeftWindowStates.Markers);
                        }} 
                    >
                        <Icons.Marker /></IconButton>
                    <IconButton 
                        switched={leftWindowState === LeftWindowStates.Layers}
                        onClick={() => {
                            if (leftWindowState === LeftWindowStates.Layers) setLeftWindowState(LeftWindowStates.None);
                            else setLeftWindowState(LeftWindowStates.Layers);
                        }}
                    >
                        <Icons.Workplace /></IconButton>
                    <IconButton
                        switched={leftWindowState === LeftWindowStates.Maps}
                        onClick={() => {
                            if (leftWindowState === LeftWindowStates.Maps) setLeftWindowState(LeftWindowStates.None);
                            else setLeftWindowState(LeftWindowStates.Maps);
                        }}
                    >
                        <Icons.Map /></IconButton>
                </ContainerPart>
            </Container>
            <div id='toolbar'>
                <Animate
                    show={!isView}
                    animation={{
                        from: { transform: 'translateX(120%)' },
                        to: { transform: 'translateX(0%)' },
                        in: '500ms'
                    }}
                    unmountOnExit={true}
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
                                switched={rightWindowState === RightWindowStates.Cursor}
                                onClick={() => setRightWindowState(RightWindowStates.Cursor)}
                            >
                                <Icons.Cursor />
                            </IconButton>
                            <IconButton
                                switched={rightWindowState === RightWindowStates.Marker}
                                onClick={() => setRightWindowState(RightWindowStates.Marker)}
                            >
                                <Icons.Add />
                            </IconButton>
                        </ContainerPart>
                    </Container>
                </Animate>
            </div>
            <Container id='switchbar' direction='row' theme={isView ? 'bright-1' : 'dark-2'}>
                <ToggleButton
                    className='toggle'
                    onCheckedChange={switchIsView}
                />
            </Container>
        </div>
    )
}