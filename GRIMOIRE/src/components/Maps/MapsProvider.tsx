import type { MapData, MarkerData, MarkerDraftData } from '@data/Maps/Types';
import { RightWindowStates, MarkerStates, LeftWindowStates } from '@data/Maps/States';

import React from 'react';
import L from 'leaflet';

import { v4 as uuid } from 'uuid';


interface InputContextType {
    selectedMarkerId: string | null,
    setSelectedMarkerId: (newMarkerId: string | null) => void,
}

const InputContext = React.createContext<InputContextType | undefined>(undefined);


interface MapContextType {
    markers: MarkerData[],
    
    markerDraft: MarkerDraftData,
    setMarkerDraft: (newMarkerData: MarkerDraftData) => void,
    
    mapImg: MapData,
    setMapImg: (newMap: MapData) => void,
    
    addMarker: (latlng: L.LatLng) => void,
    updateMarker: (partial: Partial<Omit<MarkerData, 'id'>>) => void,
    removeMarker: () => void,

    updateMarkerDraft: (partial: Partial<MarkerDraftData>) => void,
}

const MapContext = React.createContext<MapContextType | undefined>(undefined);


interface OverlayContextType {

    isView: boolean,

    rightWindowState: RightWindowStates,
    setRightWindowState: (newState: RightWindowStates) => void,
    
    leftWindowState: LeftWindowStates,
    setLeftWindowState: (newState: LeftWindowStates) => void,
    
    switchIsView:() => void,
}

const OverlayContext = React.createContext<OverlayContextType | undefined>(undefined);

export function MapsProvider({ children }: { children: React.ReactNode }) {
    
    // ================ InputContext ================

    // ====== States ======

    const [selectedMarkerId, setSelectedMarkerId] = React.useState<string | null>(null);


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

    const [mapImg, setMapImg] = React.useState<MapData>({ id: '', name : '', url: null });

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

    const updateMarker = React.useCallback((partial: Partial<Omit<MarkerData, 'id'>>) => {
        if (!selectedMarkerId) return;
        setMarkers(prev => 
            prev.map(marker => 
                marker.id === selectedMarkerId ? 
                { ...marker, ...partial } : 
                marker
        ));
    }, [selectedMarkerId])
    
    const removeMarker = React.useCallback(() => {
        if (!selectedMarkerId) return;
        setMarkers(prev => 
            prev.filter(marker => 
                marker.id !== selectedMarkerId
        ));

        setSelectedMarkerId(null);
    }, [selectedMarkerId]);

    const updateMarkerDraft = React.useCallback((partial: Partial<MarkerDraftData>) => {
        setMarkerDraft(prev =>
            ({...prev, ...partial})
        );
    }, [])

    // ================ OveralayContext ================

    // ====== States ======

    const [isView, setIsView] = React.useState<boolean>(true);

    const [rightWindowState, setRightWindowState] = React.useState<RightWindowStates>(RightWindowStates.Cursor);
    const [leftWindowState, setLeftWindowState] = React.useState<LeftWindowStates>(LeftWindowStates.None);

    // ====== Functions ======

    const switchIsView = React.useCallback(() => {
        setIsView(prev => !prev);
        setRightWindowState(RightWindowStates.Cursor);
    }, []);


    // ================ useEffect ================

    React.useEffect(() => {
        if (rightWindowState === RightWindowStates.Marker) setSelectedMarkerId(null);

        setMarkers(prev => 
            prev.map(marker => ({
            
            
                ...marker,
                isDraggable: marker.id === selectedMarkerId ? !isView : false,
                state: rightWindowState === RightWindowStates.Marker ? MarkerStates.Deactivated : marker.id === selectedMarkerId ? MarkerStates.Selected : MarkerStates.Idle
            }))
        );
    }, [selectedMarkerId, isView, rightWindowState]);

    return (
        <InputContext.Provider value={{
            selectedMarkerId, setSelectedMarkerId
        }}>
        <MapContext.Provider value={{
            markers, addMarker, updateMarker, removeMarker,
            markerDraft, setMarkerDraft, updateMarkerDraft,
            mapImg, setMapImg,
        }}>
        <OverlayContext.Provider value={{
            isView, switchIsView,
            rightWindowState, setRightWindowState,
            leftWindowState, setLeftWindowState,
        }}>
            {children}
        </OverlayContext.Provider>
        </MapContext.Provider>
        </InputContext.Provider>
    )
}

export function useInputContext() {
    const context = React.useContext(InputContext);
    if (!context) {
        throw new Error('useInputContext must be used within MapsProvider');
    }
    return context;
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