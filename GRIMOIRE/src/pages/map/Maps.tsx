import 'leaflet/dist/leaflet.css';
import './maps.css'

import type { MarkerData } from './map/markerLayer/MarkerLayer';

import { useState, useMemo, useCallback } from 'react';
import { v4 as uuid } from 'uuid';

import { ImageOverlay, MapContainer } from 'react-leaflet';
import L from 'leaflet';

import { useImage } from '@hooks/useImage';
import { ToolState } from '@data/Maps/MapState.ts';

import { AddMarkerOnClick } from './AddMarkerOnClick';
import { MarkerLayer } from './map/markerLayer/MarkerLayer';
import { Overlay } from '../../components/Maps/Overlay/Overlay.tsx';
import type { MarkerDraftData } from '@data/Maps/Types.ts';

export function Maps() {

    // --- Image ---
    const imgPath = '/Knight_Planisphere.png';
    const { src: imgUrl, imgSize } = useImage(imgPath);

    const imgBounds = useMemo(() => {
        if (!imgSize) return null;

        return new L.LatLngBounds([0, 0], [imgSize.height, imgSize.width]);
    }, [imgSize]);

    const center = useMemo(() => (imgBounds ? imgBounds.getCenter() : new L.LatLng(0, 0)), [imgBounds]);


    // --- Markers ---
    const [markers, setMarkers] = useState<MarkerData[]>([]);
    const [markerDraft, setMarkerDraft] = useState<MarkerDraftData>({
        title: '',
        subtitle: undefined,
        description: undefined,
        color: '#ff0000',
        iconId: 'marker',
    })

    const handleAddMarker = useCallback((latlng: L.LatLng) => {
        if (!markerDraft.title) return;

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


    // --- New ---
    const [activeTool, setActiveTool] = useState<ToolState>(ToolState.Cursor);

    return (
        <>
            {imgSize && imgSize.width > 0 && imgSize.height > 0 && (
                <MapContainer 
                bounds={imgBounds!} 
                maxBounds={imgBounds!}
                maxBoundsViscosity={1} 
                center={center} 
                zoom={1} 
                crs={L.CRS.Simple}>

                    <ImageOverlay 
                    url={imgUrl} 
                    bounds={imgBounds!} />

                    <AddMarkerOnClick 
                    enabled={activeTool === ToolState.Marker} 
                    onAdd={handleAddMarker} />

                    <MarkerLayer 
                    markers={markers} />

                </MapContainer>
            )}

            <Overlay 
                TopBarProps={{ 
                    activeTool: activeTool, 
                    setActiveTool: setActiveTool
                }}
                MarkerEditorProps={{ 
                    markerDraft: markerDraft,
                    onDraftChange: partial => setMarkerDraft(prev => ({ ...prev, ...partial }))
                }}
            />
        </>
    )
}
