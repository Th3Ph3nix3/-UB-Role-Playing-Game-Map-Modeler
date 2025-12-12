import './topbar.css';

import type { ComponentProps } from 'react';
import { useNavigate } from 'react-router-dom';

import { RightWindowStates } from '@data/Maps/States';

import { Container, ContainerPart } from '@components/Common/Containers/Containers.tsx';
import { IconButton } from '@components/Common/IconButton/IconButton.tsx';
import { ToggleButton } from '@components/Common/ToggleButton/ToggleButton';
import { Animate } from '@components/Common/Animation/Animate';
import * as Icons from '@components/Common/SVG/index.ts'; 

export type TopbarProps = {
    activeTool: string,
    isView: boolean,
    setActiveTool(action: RightWindowStates): void,
    setIsView(state: boolean): void,
}

export function Topbar({ activeTool, isView, setActiveTool, setIsView, ...remain }: TopbarProps & ComponentProps<'div'>) {

    const navigate = useNavigate();

    return (
        <div id='topbar' {...remain}>
            <Container id='homebar' direction='row' theme={isView ? 'bright-1' : 'dark-2'}>
                <ContainerPart direction='row'>
                    <IconButton onClick={() => navigate('/lobby')}>
                        <Icons.Home /></IconButton>
                    <IconButton isSwitch>
                        <Icons.Setting /></IconButton>
                    <IconButton isSwitch>
                        <Icons.Help /></IconButton>
                </ContainerPart>
            </Container>
            <Container id='layerbar' direction='row' theme={isView ? 'bright-2' : 'dark-1'}>
                <ContainerPart direction='row'>
                    <IconButton isSwitch>
                        <Icons.Marker /></IconButton>
                    <IconButton isSwitch>
                        <Icons.Workplace /></IconButton>
                    <IconButton isSwitch>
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
                            switched={activeTool === RightWindowStates.Cursor}
                            onClick={() => setActiveTool(RightWindowStates.Cursor)}
                        >
                            <Icons.Cursor />
                        </IconButton>
                        <IconButton 
                            switched={activeTool === RightWindowStates.Marker} 
                            onClick={() => setActiveTool(RightWindowStates.Marker)}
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
                    onCheckedChange={state => setIsView(!state)}
                />
            </Container>
        </div>
    )
}