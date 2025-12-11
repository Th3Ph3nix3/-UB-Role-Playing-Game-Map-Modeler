import type { MarkerData, MarkerDraftData } from '@data/Maps/Types';
import { EditWindowStates, MarkerStates, OverlayStates } from '@data/Maps/States';

import React, { useContext } from 'react';
import L from 'leaflet';

import { uuid } from 'zod';



interface MapContextType {
    markers: MarkerData[],

    markerDraft: MarkerDraftData,
    setMarkerDraft: (newMarkerData: MarkerDraftData) => void,

    selectedMarkerId: string | null,
    setSelectedMarkerId: (newMarkerId: string | null) => void,

    addMarker: (latlng: L.LatLng) => void,
    updateMarker: () => void,
    removeMarker: () => void,
}

const MapContext = React.createContext<MapContextType | undefined>(undefined);


interface OverlayContextType {

    overlayState: OverlayStates,
    setOverlayState: (newState: OverlayStates) => void,

    editWindowState: EditWindowStates
    setEditWindowState: (newState: EditWindowStates) => void,
}

const OverlayContext = React.createContext<OverlayContextType | undefined>(undefined);

export function MapsProvider({ children }: { children: React.ReactNode }) {
    
    // ================ MapContext ================

    // ====== States ======

    const [markers, setMarkers] = React.useState<MarkerData[]>([]);

    const [markerDraft, setMarkerDraft] = React.useState<MarkerDraftData>({
        title: undefined,
        subtitle: undefined,
        description: undefined,
        color: '#403636',
        iconId: 'marker',
    });

    const [selectedMarkerId, setSelectedMarkerId] = React.useState<string | null>(null);

    // ====== Function ======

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
                state: MarkerStates.Deactivated,
            },
        ]);
    }, [markerDraft]);

    const updateMarker = React.useCallback(() => {
        if (!selectedMarkerId) return;
        setMarkers(prev => prev.map(marker => marker.id === selectedMarkerId ? { ...marker, ...markerDraft } : marker));
    }, [selectedMarkerId, markerDraft])
    
    const removeMarker = React.useCallback(() => {
        if (!selectedMarkerId) return;
        setMarkers(prev => prev.filter(marker => marker.id !== selectedMarkerId));
        setSelectedMarkerId(null);
    }, [selectedMarkerId]);


    // ================ OveralayContext ================

    // ====== States ======

    const [overlayState, setOverlayState] = React.useState(OverlayStates.View);

    const [editWindowState, setEditWindowState] = React.useState(EditWindowStates.Cursor);

    return (
        <MapContext.Provider value={{
            markers, addMarker, updateMarker, removeMarker,
            markerDraft, setMarkerDraft,
            selectedMarkerId, setSelectedMarkerId,
        }}>
        <OverlayContext.Provider value={{
            overlayState, setOverlayState,
            editWindowState, setEditWindowState,
        }}>
            {children}
        </OverlayContext.Provider>
        </MapContext.Provider>
    )
}

export function useMapContext() {
    const context = useContext(MapContext);
    if (!context) throw new Error('useMapContext must be used within a MapsProvider');
    return context;
}

export function useOverlayContext() {
    const context = useContext(OverlayContext);
    if (!context) throw new Error('useOverlayContext must be used within a MapsProvider');
    return context;
}