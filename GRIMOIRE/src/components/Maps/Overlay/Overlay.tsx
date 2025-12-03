import './overlay.css';

import type { ComponentProps } from 'react';
import type { TopbarProps } from './topbar/Topbar.tsx';
import type { MarkerEditorProps } from './windows/MarkerEditor/MarkerEditor.tsx';

import { ToolState } from '@data/Maps/MapState.ts'

import { Animate } from '@components/Common/Animation/Animate.tsx';

import { Topbar } from './topbar/Topbar.tsx';
import { MarkerEditor } from './windows/MarkerEditor/MarkerEditor.tsx';

type OverlayProps = ComponentProps<'div'> & {
    TopBarProps: TopbarProps,
    MarkerEditorProps: MarkerEditorProps,
}

export function Overlay({ TopBarProps, MarkerEditorProps, ...remain }: OverlayProps) {

    return (
        <div id='map-overlay' {...remain}>
            <Topbar 
                {...TopBarProps} 
            />

            <Animate
                show={ToolState.Marker === TopBarProps.activeTool}
                animation={{ 
                    from: { transform: 'translateX(120%)' },
                    to: { transform: 'translateX(0)'},
                    in: '500ms'
                }}
            >
                <MarkerEditor
                    {...MarkerEditorProps}
                />
            </Animate>
        </div>
    )
}