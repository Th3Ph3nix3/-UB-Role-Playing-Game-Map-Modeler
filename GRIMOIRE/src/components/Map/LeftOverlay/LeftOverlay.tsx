import './leftOverlay.css';

import type { LeftWindowStates } from '@data/Maps/MapsTypes';

import React from 'react';

import { Animate } from '@components/Common/Animation/Animate';

import { LeftTopbar } from './Topbar/LeftTopbar';
import { MapsEditor } from './Windows/MapsEditor/MapsEditor';

type LeftOverlayProps = React.ComponentProps<'div'>;

export function LeftOverlay({ ...remain }: LeftOverlayProps) {

    const [leftWindowState, setLeftWindowState] = React.useState<LeftWindowStates>('CLOSED');

    return (
        <div
            id='left-overlay'
            {...remain}
        >
            {/* ////////////// TOPBAR ////////////// */}

            <LeftTopbar
                leftWindowProps={{ leftWindowState, setLeftWindowState }}
            />

            {/* ////////////// WINDOWS ////////////// */}

            {/* Window to manage the displayed maps */}
            <Animate 
                show={ leftWindowState === 'CLOSED' } 
                animation={{ from: { transform: 'translateX(-120%)' }, to: { transform: 'translateX(0)'}, in: '500ms' }}
            >
                <MapsEditor />
            </Animate>
        </div>
    );
}