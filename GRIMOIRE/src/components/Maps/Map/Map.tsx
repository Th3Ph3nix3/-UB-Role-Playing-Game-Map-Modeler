import './map.css'

import { useMemo } from 'react';
import { MapContainer, ImageOverlay } from 'react-leaflet';
import * as L from 'leaflet';

import { useImage } from '@hooks/useImage';
import { ToolState } from '@data/Maps/MapState';
import type { MarkerData } from '@data/Maps/Types.ts';

import { AddMarkerOnClick } from './AddMarkerOnClick';
import { MarkerLayer } from './MarkerLayer';

type MapProps = {
    markers: MarkerData[],
    activeTool: ToolState,
    handleAddMarker(latlng: L.LatLng): void,
    onMarkerClick(m: MarkerData): void
}

export function Map({ markers, activeTool, handleAddMarker, onMarkerClick }: MapProps) {

    const imgPath = '/Bald.jpg';
    const { src: imgUrl, imgSize } = useImage(imgPath);

    const imgBounds = useMemo(() => {
        if (!imgSize) return null;

        return new L.LatLngBounds([0, 0], [imgSize.height, imgSize.width]);
    }, [imgSize]);

    const center = useMemo(() => (imgBounds ? imgBounds.getCenter() : new L.LatLng(0, 0)), [imgBounds]);

    return (
        <>
        {imgSize && imgSize.width > 0 && imgSize.height > 0 && (
            <MapContainer 
                bounds={imgBounds!} 
                maxBounds={imgBounds!}
                maxBoundsViscosity={1} 
                center={center} 
                zoom={1} 
                crs={L.CRS.Simple}
            >

                <ImageOverlay 
                    url={imgUrl} 
                    bounds={imgBounds!} 
                />

                <AddMarkerOnClick 
                    enabled={activeTool === ToolState.Marker} 
                    onAdd={handleAddMarker} 
                />

                <MarkerLayer 
                    markers={markers}
                    onMarkerClick={onMarkerClick}
                />

            </MapContainer>
        )}
        </>
    )
}