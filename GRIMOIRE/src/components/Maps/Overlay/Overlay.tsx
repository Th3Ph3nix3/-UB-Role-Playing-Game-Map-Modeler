import './overlay.css';

import type { ComponentProps, RefObject } from 'react';
import type { TopbarProps } from './topbar/Topbar.tsx';
import type { MarkerEditorProps } from './windows/MarkerEditor/MarkerEditor.tsx';

import { useEffect, useRef, useState } from 'react'; 

import { ToolState } from '@data/Maps/MapState.ts'

import { Topbar } from './topbar/Topbar.tsx';
import { MarkerEditor } from './windows/MarkerEditor/MarkerEditor.tsx';

type OverlayProps = ComponentProps<'div'> & {
    TopBarProps: TopbarProps,
    MarkerEditorProps: MarkerEditorProps,
}

type MountedState = {
    name: ToolState,
    ref: RefObject<HTMLDivElement | null> | null,
}

export function Overlay({ TopBarProps, MarkerEditorProps, ...remain }: OverlayProps) {

    const toMount: MountedState[] = [
        { name: ToolState.Cursor, ref: null },
        { name: ToolState.Marker, ref: useRef<HTMLDivElement>(null) },
    ];

    const [isMounted, setIsMounted] = useState<MountedState>(toMount[0]);
    const toMountHandler = () => setIsMounted(() => toMount.filter(e => e.name === TopBarProps.activeTool)[0]);

    useEffect(() => {
        if (isMounted.name !== ToolState.Cursor) {
            const currentMount = isMounted.ref?.current;
            if (!currentMount) return;

            if (isMounted.name === TopBarProps.activeTool) {
                toMountHandler();
            }

            currentMount.addEventListener('transitionend', toMountHandler);

            currentMount.classList.remove('slidein');
        }
        else {
            toMountHandler();
        }
    }, [TopBarProps.activeTool]);

    useEffect(() => {
        if (isMounted.name !== ToolState.Cursor) {
            const currentMount = isMounted.ref?.current;
            if (!currentMount) return;

            currentMount.classList.add('slidein');
       }
    }, [isMounted]);

    return (
        <div id='map-overlay' {...remain}>
            <Topbar 
                {...TopBarProps} 
            />

            {isMounted.name === ToolState.Marker && 
            <MarkerEditor 
                ref={toMount[1].ref} 
                {...MarkerEditorProps}
                isCreateState
            />
            }
        </div>
    )
}