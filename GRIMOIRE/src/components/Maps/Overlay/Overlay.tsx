import './overlay.css';

import type { ComponentProps } from 'react';

import { LeftWindowStates, RightWindowStates } from '@data/Maps/States.ts'

import { Animate } from '@components/Common/Animation/Animate.tsx';

import { Topbar } from './topbar/Topbar.tsx';
import { MapsEditor } from './windows/MapsEditor/MapsEditor.tsx';
import { MarkerEditor } from './windows/MarkerEditor/MarkerEditor.tsx';
import { MarkerView } from './windows/MarkerView/MarkerView.tsx';
import { useInputContext, useOverlayContext } from '@components/Maps/MapsProvider.tsx';
import { HelpWindow } from './windows/HelpWindow/HelpWindow.tsx';

export function Overlay({ ...remain }: ComponentProps<'div'>) {

    const { selectedMarkerId } = useInputContext();

    const { isView, rightWindowState, leftWindowState } = useOverlayContext();

    return (
        <div id='map-overlay' {...remain}>
            <Topbar 
                id='topbar'
            />

            <Animate
                show={ leftWindowState === LeftWindowStates.Maps }
                animation={{ 
                    from: { transform: 'translateX(-120%)' },
                    to: { transform: 'translateX(0)'},
                    in: '500ms'
                }}
            >
                <MapsEditor
                    id='maps-editor' 
                    isView={isView} 
                />
            </Animate>

            <Animate
                show={ leftWindowState === LeftWindowStates.Help }
                animation={{
                    from: { transform: 'translateX(-120%)' },
                    to: { transform: 'translateX(0)' },
                    in: '500ms',
                }}
                unmountOnExit={true}
            >
                <HelpWindow
                    id='help-overlay'
                />
            </Animate>

            <Animate
                show={selectedMarkerId && isView ? true : false}
                animation={{
                    from: { transform: 'translateX(120%)' },
                    to: { transform: 'translateX(0)' },
                    in: '500ms'
                }}
            >
                <MarkerView
                    id='marker-view'
                />
            </Animate>

            <Animate
                show={rightWindowState === RightWindowStates.Marker && !isView ? true : false}
                animation={{ 
                    from: { transform: 'translateX(120%)' },
                    to: { transform: 'translateX(0)' },
                    in: '500ms'
                }}
            >
                <MarkerEditor
                    id='marker-creator'
                />
            </Animate>

            <Animate
                show={rightWindowState === RightWindowStates.Cursor && selectedMarkerId && !isView ? true : false}
                animation={{ 
                    from: { transform: 'translateX(120%)' },
                    to: { transform: 'translateX(0)' },
                    in: '500ms'
                }}
            >
                <MarkerEditor
                    id='marker-editor'
                    isEditing
                />
            </Animate>
        </div>
    )
}