import './overlay.css';

import type { MarkerData, MarkerDraftData, MapImageData } from '@data/Maps/Types.ts';

import React from 'react';
import L from 'leaflet';

import { useMap } from 'react-leaflet';
import { v4 as uuid } from 'uuid';

import { MarkerStates, LeftWindowStates, RightWindowStates } from '@data/Maps/States.ts';

import { Animate } from '@components/Common/Animation/Animate.tsx';

import { MapsEditor } from './windows/MapsEditor/MapsEditor.tsx';
import { MarkerEditor } from './windows/MarkerEditor/MarkerEditor.tsx';
import { Topbar } from './topbar/Topbar.tsx';

type OverlayProps = React.ComponentProps<'div'> & {
    setMarkers: (newMarkers: MarkerData[] | ((prev: any) => any[])) => void,
};

export function Overlay({setMarkers, ...remain}: OverlayProps) {

    ////////////////////// MAP HOOK //////////////////////

    // Leaflet Hook to interact with the map instance.
    const map = useMap();

    ////////////////////// MAPS EDITOR //////////////////////

    const [mapImage, setMapImage] = React.useState<MapImageData | null>(null);

    // Map image update logic
    React.useEffect(() => {
        if (mapImage) {

            // Cleaning up all layers to ensure stability
            map.eachLayer((layer) => {
                if (layer instanceof L.ImageOverlay) {
                    map.removeLayer(layer);
                }
            });

            const bounds = new L.LatLngBounds([[0, 0], [mapImage.height, mapImage.width]]);

            L.imageOverlay(mapImage.url, bounds).addTo(map);
            map.setMaxBounds(bounds);

            map.invalidateSize();
            map.setView([mapImage.height / 2, mapImage.width / 2], 1);
        }
    }, [mapImage, map]);

    ////////////////////// OVERLAY STATES //////////////////////

    // isView = True -> Reading Mode
    // isView = False -> Editing Mode
    const [isView, setIsView] = React.useState<boolean>(true);

    const switchIsView = React.useCallback(() => {
        setIsView(prev => {
            if (!prev) setRightWindowState(RightWindowStates.CURSOR)
            return !prev;
        })
    }, []);

    // Tells which floating window is open if any is.
    const [leftWindowState, setLeftWindowState] = React.useState<LeftWindowStates>(LeftWindowStates.CLOSED);
    const [rightWindowState, setRightWindowState] = React.useState<RightWindowStates>(RightWindowStates.CURSOR);

    ////////////////////// MARKERS //////////////////////
    
    const [markerDraft, setMarkerDraft] = React.useState<MarkerDraftData>({
        title: undefined,
        subtitle: undefined,
        description: undefined,
        color: '#403636',
        iconId: 'marker',
    });
    
    const addMarker = React.useCallback((latLng: L.LatLng) => {
        setMarkers(prev => [...prev,
            {
                id: uuid().toString(),
                position: [latLng.lat, latLng.lng],

                title: markerDraft.title ?? '',
                subtitle: markerDraft.subtitle ?? '',
                description: markerDraft.description ?? '',
                color: markerDraft.color,
                iconId: markerDraft.iconId,

                isDraggable: false,
                state: MarkerStates.IDLE,
            },
        ]);
    }, [markerDraft]);

    const handleMapClickAddMarker = React.useCallback((e: L.LeafletMouseEvent) => {
        addMarker(e.latlng);
    }, []);

    React.useEffect(() => {
        if (rightWindowState === RightWindowStates.MARKER) {
            map.getContainer().style.cursor = 'crosshair';
            map.on('click', handleMapClickAddMarker);
        } else {
            map.getContainer().style.cursor = 'default';
            map.off('click', handleMapClickAddMarker);
        }

        return () => {
            map.getContainer().style.cursor = 'default';
            map.off('click', handleMapClickAddMarker);
        };
    }, [rightWindowState, map]);
    
    ////////////////////// RETURN //////////////////////

    return (
        <div id='map-overlay' {...remain}>
            <Topbar 
                viewProps={{ isView, switchIsView }} 
                leftWindowProps={{ leftWindowState, setLeftWindowState }}
                rightWindowProps={{ rightWindowState, setRightWindowState }}
            />

            {/* LEFT WINDOWS */}

            {/* Window to manage the displayed maps */}
            <Animate 
                show={ leftWindowState === LeftWindowStates.MAPS } 
                animation={{ from: { transform: 'translateX(-120%)' }, to: { transform: 'translateX(0)'}, in: '500ms' }}
            >
                <MapsEditor 
                    id='maps-editor' 
                    isView={isView} 
                    setMapImage={setMapImage}
                />
            </Animate>

            {/* RIGHT WINDOWS */}

            {/* Window to create new markers */}
            <Animate
                show={rightWindowState === RightWindowStates.MARKER && !isView ? true : false}
                animation={{ from: { transform: 'translateX(120%)' }, to: { transform: 'translateX(0)'}, in: '500ms' }}
            >
                <MarkerEditor
                    id='marker-creator'
                    markerDraftProps={{ markerDraft, setMarkerDraft }}
                />
            </Animate>
        </div>
    )
}