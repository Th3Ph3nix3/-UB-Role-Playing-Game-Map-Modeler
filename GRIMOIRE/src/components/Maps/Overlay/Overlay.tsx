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
    MarkerCreatorProps: MarkerEditorProps,
    MarkerEditorProps: MarkerEditorProps,
    isMarkerClicked: boolean
}

export function Overlay({ TopBarProps, MarkerCreatorProps, MarkerEditorProps, isMarkerClicked, ...remain }: OverlayProps) {

    return (
        <div id='map-overlay' {...remain}>
            <Topbar
                {...TopBarProps}
            />

            <Animate
                show={TopBarProps.activeTool === ToolState.Marker}
                animation={{ 
                    from: { transform: 'translateX(120%)' },
                    to: { transform: 'translateX(0)'},
                    in: '500ms'
                }}
                unmountOnExit={false}
            >
                <MarkerEditor
                    id='marker-editor' 
                    {...MarkerCreatorProps}
                />
            </Animate>

            <Animate
                show={isMarkerClicked}
                animation={{ 
                    from: { transform: 'translateX(120%)' },
                    to: { transform: 'translateX(0)'},
                    in: '500ms'
                }}
                unmountOnExit={false}
            >
                <MarkerEditor
                    id='marker-creator' 
                    {...MarkerEditorProps}
                />
            </Animate>
        </div>
    )
}