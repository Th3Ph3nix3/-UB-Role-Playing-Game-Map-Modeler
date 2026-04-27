import './leftOverlay.css';

import React from 'react';

import { LeftWindowStates } from '@data/Maps/MapsStates';

import { Animate } from '@components/Common/Animation/Animate';

import { LeftTopbar } from './Topbar/LeftTopbar';
import { MapsEditor } from './Windows/MapsEditor/MapsEditor';

type LeftOverlayProps = React.ComponentProps<'div'>;

export function LeftOverlay({ ...remain }: LeftOverlayProps) {

    const [leftWindowState, setLeftWindowState] = React.useState<LeftWindowStates>(LeftWindowStates.CLOSED);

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
                show={ leftWindowState === LeftWindowStates.MAPS } 
                animation={{ from: { transform: 'translateX(-120%)' }, to: { transform: 'translateX(0)'}, in: '500ms' }}
            >
                <MapsEditor />
            </Animate>
        </div>
    );
}