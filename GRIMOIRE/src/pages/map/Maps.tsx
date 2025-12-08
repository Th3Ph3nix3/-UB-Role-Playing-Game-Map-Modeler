import 'leaflet/dist/leaflet.css';

import { useState, useCallback, useEffect } from 'react';
import { v4 as uuid } from 'uuid';

import L from 'leaflet';

import type { MarkerData } from '@data/Maps/Types.ts';
import { ToolState } from '@data/Maps/MapState.ts';

import { Map } from '@components/Maps/Map/Map.tsx';
import { Overlay } from '@components/Maps/Overlay/Overlay.tsx';
import type { MarkerDraftData } from '@data/Maps/Types.ts';

export function Maps() {

    // --- Markers ---
    const [markers, setMarkers] = useState<MarkerData[]>([]);
    const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(null)
    const [markerDraft, setMarkerDraft] = useState<MarkerDraftData>({
        title: '',
        subtitle: undefined,
        description: undefined,
        color: '#403636',
        iconId: 'marker',
    })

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
            },
        ]);
    }, [markerDraft]);

    function handleRemoveMarker() {
        setMarkers(prev => prev.filter(m => m.id !== selectedMarkerId));
        setIsClicked(false);
    }

    // --- Marker - View ---
    const [isView, setIsView] = useState<boolean>(true);

    // --- Marker - Edit ---
    const [activeTool, setActiveTool] = useState<ToolState>(ToolState.Cursor);

    function onMarkerClick(marker: MarkerData) {
        if (activeTool === ToolState.Marker) return;

        const { id, position, ...extracted } = marker; 

        if (id === selectedMarkerId && isClicked) {
            setIsClicked(false);
            return;
        }

        setSelectedMarkerId(id);
        setMarkerDraft(extracted);
        setIsClicked(true);
    }

    const [isClicked, setIsClicked] = useState<boolean>(false);

    useEffect(() => {
        if (activeTool === ToolState.Marker) {
            setIsClicked(false);
            setMarkerDraft({
                title: '',
                subtitle: undefined,
                description: undefined,
                color: '#403636',
                iconId: 'marker',
            });
        }
    }, [activeTool])

    const updateMarker = useCallback((updatedDraft: MarkerDraftData) => {
        if (!selectedMarkerId) return;
  
        setMarkers(prev => 
            prev.map(marker => marker.id === selectedMarkerId ? { ...marker, ...updatedDraft } : marker)
        );
    }, [selectedMarkerId]);

    useEffect(() => {
        if (isClicked && selectedMarkerId) updateMarker(markerDraft);
    }, [markerDraft])

    return (
        <>
            <Map 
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
                        setIsClicked(false);
                    },
                    isView: isView,
                    setIsView: state => {
                        setActiveTool(ToolState.Cursor);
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
                isMarkerClicked={isClicked}
            />
        </>
    )
}
