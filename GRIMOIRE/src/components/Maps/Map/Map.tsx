import './map.css'

import React from 'react';
import { MapContainer, ImageOverlay } from 'react-leaflet';
import * as L from 'leaflet';

import { useImage } from '@hooks/useImage';

import { AddMarkerOnClick } from './AddMarkerOnClick';
import { MarkerLayer } from './MarkerLayer';

type MapProps = {
    mapPath: string
}

export function Map({ mapPath }: MapProps) {

    const imgPath = mapPath;
    const { src: imgUrl, imgSize } = useImage(imgPath);

    const imgBounds = React.useMemo(() => {
        if (!imgSize) return null;

        return new L.LatLngBounds([0, 0], [imgSize.height, imgSize.width]);
    }, [imgSize]);

    const center = React.useMemo(() => (imgBounds ? imgBounds.getCenter() : new L.LatLng(0, 0)), [imgBounds]);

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

                <AddMarkerOnClick />

                <MarkerLayer />

            </MapContainer>
        )}
        </>
    )
}