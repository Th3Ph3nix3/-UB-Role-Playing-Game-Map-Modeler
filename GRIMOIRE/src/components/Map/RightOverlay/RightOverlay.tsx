import './rightOverlay.css';

import type { RightWindowStates } from '@data/Maps/MapsTypes.ts';
import type { AnimationProp } from '@components/Common/Animation/Animate';

import React from 'react';

import { useMap } from 'react-leaflet';

import { Animate } from '@components/Common/Animation/Animate';
import { useOverlayContext } from '@components/Map/Overlay.tsx';

import useMarkerStore from '../Stores/useMarkerStore.ts';

import { RightTopbar } from './Topbar/RightTopbar.tsx';
import { MarkerView } from './Windows/MarkerView/MarkerView.tsx';
import { MarkerEditor } from './Windows/MarkerEditor/MarkerEditor.tsx';
import { MarkerCreator } from './Windows/MarkerCreator/MarkerCreator.tsx';

type LeftOverlayProps = React.ComponentProps<'div'>;

export const RightOverlay = React.memo(({ ...remain }: LeftOverlayProps) => {

    /////////////////// MAP HOOK ///////////////////

    const map = useMap();

    /////////////////// CONTEXT ///////////////////

    const { isView } = useOverlayContext();

    /////////////////// STORE ///////////////////

    const selectedMarkerId = useMarkerStore(state => state.selectedMarkerId);
    const setAreMarkerDeactivated = useMarkerStore(state => state.setAreMarkerDeactivated);

    /////////////////// STATE ///////////////////

    // State managing which tool is currently in use
    const [rightWindowState, setRightWindowState] = React.useState<RightWindowStates>('CURSOR');

    // Animation used by the windows, put here to be stable and not inline
    const rightWindowAnimation: AnimationProp = React.useMemo(() => {
        return { from: { transform: 'translateX(120%)', opacity: 0 }, to: { transform: 'translateX(0)', opacity: 1 }, in: '500ms' }
    }, [])

    // Set the cursor depending on the current tool
    React.useEffect(() => {
        if (rightWindowState === 'MARKER') {
            map.getContainer().style.cursor = "crosshair";
            setAreMarkerDeactivated(true);
        }
        else {
            map.getContainer().style.cursor = "";
            setAreMarkerDeactivated(false);
        }
    }, [rightWindowState, setAreMarkerDeactivated, map]);

    // Manage the tools and selection on mode cahnge (read / write)
    React.useEffect(() => {
        if (isView) {
            setRightWindowState('CURSOR');
        }
    }, [isView])
    
    return (
        <div
            id='right-overlay'
            {...remain}
        >
            {/* ////////////// TOPBAR ////////////// */}

            <RightTopbar
                rightWindowState={ rightWindowState }
                setRightWindowState={ setRightWindowState }
            />

            {/* ////////////// READ WINDOWS ////////////// */}

            {/* Window to see the textual data of a marker */}
            <Animate
                show={selectedMarkerId && isView ? true : false}
                animation={ rightWindowAnimation }
            >
                <MarkerView />
            </Animate>

            {/* ////////////// WRITE WINDOWS ////////////// */}

            {/* Window used to modify markers */}
            <Animate
                show={rightWindowState === 'CURSOR' && selectedMarkerId && !isView ? true : false}
                animation={ rightWindowAnimation }
            >
                <MarkerEditor />
            </Animate>

            {/* Window to create new markers */}
            <Animate
                show={rightWindowState === 'MARKER' && !isView ? true : false}
                animation={ rightWindowAnimation }
            >
                <MarkerCreator />
            </Animate>

        </div>
    );
});