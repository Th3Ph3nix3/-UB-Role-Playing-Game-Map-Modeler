import './rightOverlay.css';

import type { MarkerData, RightWindowStates } from '@data/Maps/MapsTypes.ts';
import type { AnimationProp } from '@components/Common/Animation/Animate';
import type { HistoryMethods } from '@hooks/Maps/useMapHistory.ts';

import React from 'react';

import { useMap } from 'react-leaflet';

import { Animate } from '@components/Common/Animation/Animate';
import { useOverlayContext } from '@components/Map/Overlay.tsx';

import { RightTopbar } from './Topbar/RightTopbar.tsx';
import { MarkerView } from './Windows/MarkerView/MarkerView.tsx';
import { MarkerEditor } from './Windows/MarkerEditor/MarkerEditor.tsx';
import { MarkerCreator } from './Windows/MarkerCreator/MarkerCreator.tsx';

type LeftOverlayProps = React.ComponentProps<'div'> & {
    selectedMarker: MarkerData | undefined,
    historyMethods: HistoryMethods,
    setDeactivateAll: (newState: React.SetStateAction<boolean>) => void,
};

export const RightOverlay = React.memo(({ selectedMarker, historyMethods, setDeactivateAll, ...remain }: LeftOverlayProps) => {

    /////////////////// MAP HOOK ///////////////////

    const map = useMap();

    /////////////////// CONTEXT ///////////////////

    const { isView } = useOverlayContext();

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
            setDeactivateAll(true);
        }
        else {
            map.getContainer().style.cursor = "";
            setDeactivateAll(false)
        }
    }, [rightWindowState]);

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
                undo={ historyMethods.undo }
                redo={ historyMethods.redo }
                rightWindowState={ rightWindowState }
                setRightWindowState={ setRightWindowState }
            />

            {/* ////////////// READ WINDOWS ////////////// */}

            {/* Window to see the textual data of a marker */}
            <Animate
                show={selectedMarker && isView ? true : false}
                animation={ rightWindowAnimation }
            >
                <MarkerView
                    selectedMarker={ selectedMarker }
                />
            </Animate>

            {/* ////////////// WRITE WINDOWS ////////////// */}

            {/* Window used to modify markers */}
            <Animate
                show={rightWindowState === 'CURSOR' && selectedMarker && !isView ? true : false}
                animation={ rightWindowAnimation }
            >
                <MarkerEditor
                    selectedMarker={ selectedMarker }
                    commit={ historyMethods.commit }
                    debouncedCommit={ historyMethods.debouncedCommit }
                />
            </Animate>

            {/* Window to create new markers */}
            <Animate
                show={rightWindowState === 'MARKER' && !isView ? true : false}
                animation={ rightWindowAnimation }
            >
                <MarkerCreator
                    commit={ historyMethods.commit }
                />
            </Animate>

        </div>
    );
});