import type { MarkerData, MarkerDraftData } from '@data/Maps/Types';
import { RightWindowStates, MarkerStates, LeftWindowStates } from '@data/Maps/States';

import React from 'react';
import L from 'leaflet';

import { v4 as uuid } from 'uuid';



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

    isView: boolean,

    rightWindowState: RightWindowStates,
    
    leftWindowState: LeftWindowStates,
    
    switchIsView:() => void,
    changeLeftWindowState: (newState: LeftWindowStates) => void,
    changeRightWindowState: (newState: RightWindowStates) => void,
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

    // ====== Functions ======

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
        setMarkers(prev => 
            prev.map(marker => 
                marker.id === selectedMarkerId ? 
                { ...marker, ...markerDraft } : 
                marker
        ));
    }, [selectedMarkerId, markerDraft])
    
    const removeMarker = React.useCallback(() => {
        if (!selectedMarkerId) return;
        setMarkers(prev => 
            prev.filter(marker => 
                marker.id !== selectedMarkerId
        ));

        setSelectedMarkerId(null);
    }, [selectedMarkerId]);


    // ================ OveralayContext ================

    // ====== States ======

    const [isView, setIsView] = React.useState<boolean>(false);

    const [rightWindowState, setRightWindowState] = React.useState<RightWindowStates>(RightWindowStates.Cursor);
    const [leftWindowState, setLeftWindowState] = React.useState<LeftWindowStates>(LeftWindowStates.None);

    // ====== Functions ======

    const changeRightWindowState = React.useCallback((newState: RightWindowStates) => {
        setRightWindowState(newState);
        
        setMarkers(prev => 
            prev.map(marker => { 
                return {...marker, state: MarkerStates.Deactivated};
        }));
        
        setSelectedMarkerId(null);
        setMarkerDraft({
            title: '',
            subtitle: undefined,
            description: undefined,
            color: '#403636',
            iconId: 'marker',
        });
    }, []);

    const changeLeftWindowState = React.useCallback((newState: LeftWindowStates) => {
        setLeftWindowState(newState);
    }, [])

    const switchIsView = React.useCallback(() => {
        setIsView(prev => !prev);
    }, []);


    // ================ useEffect ================

    React.useEffect(() => {
        setMarkers(prev => 
            prev.map(marker => 
                marker.id === selectedMarkerId ?
                {...marker, isDraggable: isView ? false : true, state: MarkerStates.Selected} : 
                {...marker, isDraggable: false, state: MarkerStates.Idle}
        ));
    }, [selectedMarkerId, isView])

    return (
        <MapContext.Provider value={{
            markers, addMarker, updateMarker, removeMarker,
            markerDraft, setMarkerDraft,
            selectedMarkerId, setSelectedMarkerId,
        }}>
        <OverlayContext.Provider value={{
            isView, switchIsView,
            rightWindowState, changeRightWindowState,
            leftWindowState, changeLeftWindowState,
        }}>
            {children}
        </OverlayContext.Provider>
        </MapContext.Provider>
    )
}

export function useMapContext() {
    const context = React.useContext(MapContext);
    if (!context) {
        throw new Error('useMapContext must be used within MapsProvider');
    }
    return context;
}

export function useOverlayContext() {
    const context = React.useContext(OverlayContext);
    if (!context) {
        throw new Error('useOverlayContext must be used within MapsProvider');
    }
    return context;
}