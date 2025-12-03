import './topbar.css';

import { ToolState } from '@data/Maps/MapState.ts';

import { Container, ContainerPart } from '@components/Common/Containers/Containers.tsx';
import { IconButton } from '@components/Common/IconButton/IconButton.tsx';
import * as Icons from '@components/Common/SVG/index.ts'; 
import type { ComponentProps } from 'react';

export type TopbarProps = {
    activeTool: string,
    setActiveTool(action: ToolState): void,
}

export function Topbar({ activeTool, setActiveTool, ...remain }: TopbarProps & ComponentProps<'div'>) {
    return (
        <div id='topbar' {...remain}>
            <Container id='homebar' direction='row' theme='dark-2'>
                <ContainerPart direction='row'>
                    <IconButton isSwitch>
                        <Icons.Home /></IconButton>
                    <IconButton isSwitch>
                        <Icons.Setting /></IconButton>
                    <IconButton isSwitch>
                        <Icons.Help /></IconButton>
                </ContainerPart>
            </Container>
            <Container id='layerbar' direction='row' theme='dark-1'>
                <ContainerPart direction='row'>
                    <IconButton isSwitch>
                        <Icons.Marker /></IconButton>
                    <IconButton isSwitch>
                        <Icons.Workplace /></IconButton>
                    <IconButton isSwitch>
                        <Icons.Map /></IconButton>
                </ContainerPart>
            </Container>
            <Container id='toolbar' direction='row' theme='bright-2' divise>
                <ContainerPart direction='row'>
                    <IconButton>
                        <Icons.BackArrow /></IconButton>
                    <IconButton>
                        <Icons.ForthArrow /></IconButton>
                </ContainerPart>
                <ContainerPart direction='row'>
                    <IconButton 
                        switched={activeTool === ToolState.Cursor}
                        onClick={() => setActiveTool(ToolState.Cursor)}
                    >
                        <Icons.Cursor />
                    </IconButton>
                    <IconButton 
                        switched={activeTool === ToolState.Marker} 
                        onClick={() => setActiveTool(ToolState.Marker)}
                    >
                        <Icons.Add />
                    </IconButton>
                </ContainerPart>
            </Container>
        </div>
    )
}