import './leftOverlay.css';

import type { LeftWindowStates } from '@data/Maps/MapsTypes';
import type { AnimationProp } from '@components/Common/Animation/Animate';

import React from 'react';

import { Animate } from '@components/Common/Animation/Animate';

import { LeftTopbar } from './Topbar/LeftTopbar';
import { MapsParameter } from './Windows/MapsParameter/MapsParameter';
import { MapsEditor } from './Windows/MapsEditor/MapsEditor';

type LeftOverlayProps = React.ComponentProps<'div'>;

export const LeftOverlay = React.memo(({ ...remain }: LeftOverlayProps) => {

    const [leftWindowState, setLeftWindowState] = React.useState<LeftWindowStates>('CLOSED');

    const leftWindowAnimation: AnimationProp = React.useMemo(() => {
        return { from: { transform: 'translateX(-120%)', opacity: 0 }, to: { transform: 'translateX(0)', opacity: 1 }, in: '500ms' }
    }, [])
    
    return (
        <div
            id='left-overlay'
            {...remain}
        >
            {/* ////////////// TOPBAR ////////////// */}

            <LeftTopbar
                leftWindowState={ leftWindowState }
                setLeftWindowState={ setLeftWindowState }
            />

            {/* ////////////// WINDOWS ////////////// */}

            {/* Window to display to important information of the session */}
            <Animate
                show={ leftWindowState === 'PARAM' }
                animation={ leftWindowAnimation }
            >
                <MapsParameter
                    id='maps-param'
                    setLeftWindowState={ setLeftWindowState }
                />
            </Animate>

            {/* Window to manage the displayed maps */}
            <Animate 
                show={ leftWindowState === 'MAPS' } 
                animation={ leftWindowAnimation }
            >
                <MapsEditor 
                    id='maps-editor'
                />
            </Animate>
        </div>
    );
});