import './rightOverlay.css';

import type { MarkerData, RightWindowStates } from '@data/Maps/MapsTypes.ts';

import React from 'react';

import { useMap } from 'react-leaflet';

import { Animate } from '@components/Common/Animation/Animate';
import { useViewContext } from '@components/Map/Overlay.tsx';

import { RightTopbar } from './Topbar/RightTopbar.tsx';
import { MarkerEditor } from './Windows/MarkerEditor/MarkerEditor.tsx';
import { MarkerView } from './Windows/MarkerView/MarkerView.tsx';

type LeftOverlayProps = React.ComponentProps<'div'> & {
    selectedMarker: MarkerData | undefined,
    setMarkers: (newMarkers: MarkerData[] | ((prev: any) => any[])) => void,
    resetSelectedId: () => void,
    deactivateSelectedId: () => void,
};

export function RightOverlay({ selectedMarker, setMarkers, resetSelectedId, deactivateSelectedId, ...remain }: LeftOverlayProps) {

    const map = useMap();

    const { isView } = useViewContext();

    const [rightWindowState, setRightWindowState] = React.useState<RightWindowStates>('CURSOR');

    // Set the cursor style when mounted
    React.useEffect(() => {
        if (rightWindowState === 'MARKER') {
            map.getContainer().style.cursor = "crosshair";
            deactivateSelectedId();
        }
        else {
            map.getContainer().style.cursor = "";
            resetSelectedId();
        }
    }, [rightWindowState]);

    React.useEffect(() => {
        if (isView) {
            setRightWindowState('CURSOR');

            if (rightWindowState === 'MARKER') resetSelectedId();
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
                show={selectedMarker && isView ? true : false}
                animation={{ from: { transform: 'translateX(120%)' }, to: { transform: 'translateX(0)'}, in: '500ms' }}
            >
                <MarkerView
                    selectedMarker={ selectedMarker }
                />
            </Animate>

            {/* ////////////// WRITE WINDOWS ////////////// */}

            {/* Window used to modify markers */}
            <Animate
                show={rightWindowState === 'CURSOR' && selectedMarker && !isView ? true : false}
                animation={{ from: { transform: 'translateX(120%)' }, to: { transform: 'translateX(0)'}, in: '500ms' }}
            >
                <MarkerEditor
                    setMarkers={ setMarkers }
                    selectedMarker={ selectedMarker }
                    isEditing
                />
            </Animate>

            {/* Window to create new markers */}
            <Animate
                show={rightWindowState === 'MARKER' && !isView ? true : false}
                animation={{ from: { transform: 'translateX(120%)' }, to: { transform: 'translateX(0)'}, in: '500ms' }}
            >
                <MarkerEditor
                    setMarkers={ setMarkers }
                />
            </Animate>

        </div>
    );
}