import { useEffect } from "react";

import { useMapEvents } from "react-leaflet";

export function AddMarkerOnClick({ enabled, onAdd }: { enabled: boolean; onAdd: (latlng: L.LatLng) => void; }) {
    const map = useMapEvents({
        click(e) {
            if (!enabled) return;
            onAdd(e.latlng);
        },
    });

    useEffect(() => {
        const container = map.getContainer();

        if (!container) return;
            container.style.cursor = enabled ? "crosshair" : "";

        return () => {
            container.style.cursor = "";
        };
    }, [map, enabled]);

    return null;
}