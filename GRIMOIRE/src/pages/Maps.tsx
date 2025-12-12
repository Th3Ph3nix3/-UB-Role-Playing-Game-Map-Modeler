import 'leaflet/dist/leaflet.css';

import { useState, useCallback, useEffect } from 'react';
import { v4 as uuid } from 'uuid';

import L from 'leaflet';

import type { MarkerData } from '@data/Maps/Types.ts';
import { RightWindowStates, MarkerStates } from '@data/Maps/States';

import { Map } from '@components/Maps/Map/Map.tsx';
import { Overlay } from '@components/Maps/Overlay/Overlay.tsx';
import type { MarkerDraftData } from '@data/Maps/Types.ts';

export function Maps({ mapPath }: { mapPath: string }) {

    
    // --- Markers ---
    const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(null);

    const [markers, setMarkers] = useState<MarkerData[]>([]);
    const [markerDraft, setMarkerDraft] = useState<MarkerDraftData>({
        title: '',
        subtitle: undefined,
        description: undefined,
        color: '#403636',
        iconId: 'marker',
    });

    const handleAddMarker = useCallback((latlng: L.LatLng) => {
        setMarkers((prev) => [...prev,
            {
                id: uuid(),
                position: latlng,
                title: markerDraft.title,
                subtitle: markerDraft.subtitle,
                description: markerDraft.description,
                color: markerDraft.color,
                iconId: markerDraft.iconId,
                isDraggable: false,
                state: MarkerStates.Deactivated,
            },
        ]);
    }, [markerDraft]);

    const handleRemoveMarker = useCallback(() => {
        console.log(selectedMarkerId);
        setMarkers(prev => prev.filter(m => m.id !== selectedMarkerId));
        setSelectedMarkerId(null);
    }, [selectedMarkerId]);

    const updateMarker = useCallback((updatedDraft: MarkerDraftData) => {
        if (!selectedMarkerId) return;
  
        setMarkers(prev => 
            prev.map(marker => marker.id === selectedMarkerId ? { ...marker, ...updatedDraft } : marker)
        );
    }, [selectedMarkerId]);


    // --- Map Control ---
    const [isView, setIsView] = useState<boolean>(true);
    const [activeTool, setActiveTool] = useState<RightWindowStates>(RightWindowStates.Cursor);

    function onMarkerClick(marker: MarkerData) {
        if (activeTool === RightWindowStates.Marker) return;

        const { id, position, isDraggable, state, ...extracted } = marker;

        if (id === selectedMarkerId) {
            setSelectedMarkerId(null);
            return;
        }

        setSelectedMarkerId(id);
        setMarkerDraft(extracted);
    }


    // --- Effects
    useEffect(() => {
        if (!isView) setMarkers(prev => prev.map(m => m.id === selectedMarkerId ? {...m, isDraggable: true, state: MarkerStates.Selected} : {...m, isDraggable: false, state: MarkerStates.Idle}));
        else setMarkers(prev => prev.map(m => m.id === selectedMarkerId ? {...m, isDraggable: false, state: MarkerStates.Selected} : {...m, isDraggable: false, state: MarkerStates.Idle}));
    }, [selectedMarkerId, isView]);

    useEffect(() => {
        if (activeTool === RightWindowStates.Marker) {
            setMarkers(prev => prev.map(m => { return {...m, state: MarkerStates.Deactivated}; }));
            setSelectedMarkerId(null);
            setMarkerDraft({
                title: '',
                subtitle: undefined,
                description: undefined,
                color: '#403636',
                iconId: 'marker',
            });
        } else {
            setMarkers(prev => prev.map(m => { return {...m, state: MarkerStates.Idle}; }));
        }
    }, [activeTool])

    useEffect(() => {
        if (selectedMarkerId) updateMarker(markerDraft);
    }, [markerDraft])



    return (
        <>
            <Map 
                mapPath={mapPath}
                markers={markers}
                activeTool={activeTool}
                handleAddMarker={handleAddMarker}
                onMarkerClick={onMarkerClick}
            />

            <Overlay 
                TopBarProps={{ 
                    activeTool: activeTool, 
                    setActiveTool: state => { 
                        setActiveTool(state);
                        setSelectedMarkerId(null);
                    },
                    isView: isView,
                    setIsView: state => {
                        setActiveTool(RightWindowStates.Cursor);
                        setIsView(state);
                    }
                }}
                MarkerViewProps={{
                    marker: markerDraft,
                }}
                MarkerCreatorProps={{ 
                    markerDraft: markerDraft,
                    isEditing: false,
                    onDraftChange: partial => setMarkerDraft(prev => ({ ...prev, ...partial })),
                }}
                MarkerEditorProps={{
                    markerDraft: markerDraft,
                    isEditing: true,
                    onDraftChange: partial => setMarkerDraft(prev => ({ ...prev, ...partial })),
                    onMarkerDelete: handleRemoveMarker,
                }}
                isMarkerClicked={selectedMarkerId}
            />
        </>
    )
}
