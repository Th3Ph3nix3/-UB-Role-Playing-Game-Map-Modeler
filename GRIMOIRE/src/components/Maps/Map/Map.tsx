import './map.css'

import * as React from 'react';
import * as L from 'leaflet';
import { MapContainer, ImageOverlay } from 'react-leaflet';

import { useImage } from '@hooks/useImage';

import { AddMarkerOnClick } from './AddMarkerOnClick';
import { MarkerLayer } from './MarkerLayer';
import { useMapContext } from '../MapsProvider';

export function Map() {

    const { mapImg } = useMapContext();

    const img = useImage(mapImg.url ?? null);
    const mapRef = React.useRef<any>(null);

    const imgBounds = img.imgSize.width > 0 && img.imgSize.height > 0 ? new L.LatLngBounds([0, 0], [img.imgSize.height, img.imgSize.width]) : null;
    const center = imgBounds ? imgBounds.getCenter() : new L.LatLng(0, 0);

    React.useEffect(() => {
        if (mapRef.current && imgBounds) {
            mapRef.current.setMaxBounds(imgBounds);
        }
    }, [imgBounds]);

    return (
        <>
        {img.imgSize && img.imgSize.width > 0 && img.imgSize.height > 0 && (
            <MapContainer 
                ref={mapRef}
                bounds={imgBounds!} 
                maxBounds={imgBounds!}
                maxBoundsViscosity={1} 
                center={center} 
                zoom={1} 
                crs={L.CRS.Simple}
            >

                <ImageOverlay 
                    url={img.url} 
                    bounds={imgBounds!} 
                />

                <AddMarkerOnClick />

                <MarkerLayer />

            </MapContainer>
        )}
        </>
    )
}   