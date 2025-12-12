import './overlay.css';

import type { ComponentProps } from 'react';
import type { TopbarProps } from './topbar/Topbar.tsx';
import type { MarkerViewProps } from './windows/MarkerView/MarkerView.tsx';
import type { MarkerEditorProps } from './windows/MarkerEditor/MarkerEditor.tsx';

import { RightWindowStates } from '@data/Maps/States.ts'

import { Animate } from '@components/Common/Animation/Animate.tsx';

import { Topbar } from './topbar/Topbar.tsx';
import { MarkerEditor } from './windows/MarkerEditor/MarkerEditor.tsx';
import { MarkerView } from './windows/MarkerView/MarkerView.tsx';

type OverlayProps = ComponentProps<'div'> & {
    TopBarProps: TopbarProps,
    MarkerViewProps: MarkerViewProps,
    MarkerCreatorProps: MarkerEditorProps,
    MarkerEditorProps: MarkerEditorProps,
    isMarkerClicked: string | null,
}

export function Overlay({ TopBarProps, MarkerViewProps, MarkerCreatorProps, MarkerEditorProps, isMarkerClicked, ...remain }: OverlayProps) {

    return (
        <div id='map-overlay' {...remain}>
            <Topbar
                {...TopBarProps}
            />

            <Animate
                show={isMarkerClicked && TopBarProps.isView ? true : false}
                animation={{ 
                    from: { transform: 'translateX(120%)' },
                    to: { transform: 'translateX(0)'},
                    in: '500ms'
                }}
            >
                <MarkerView
                    id='marker-view'
                    {...MarkerViewProps}
                />
            </Animate>

            <Animate
                show={TopBarProps.activeTool === RightWindowStates.Marker && !TopBarProps.isView}
                animation={{ 
                    from: { transform: 'translateX(120%)' },
                    to: { transform: 'translateX(0)'},
                    in: '500ms'
                }}
            >
                <MarkerEditor
                    id='marker-editor' 
                    {...MarkerCreatorProps}
                />
            </Animate>

            <Animate
                show={isMarkerClicked && !TopBarProps.isView ? true : false}
                animation={{ 
                    from: { transform: 'translateX(120%)' },
                    to: { transform: 'translateX(0)'},
                    in: '500ms'
                }}
            >
                <MarkerEditor
                    id='marker-creator' 
                    {...MarkerEditorProps}
                />
            </Animate>
        </div>
    )
}