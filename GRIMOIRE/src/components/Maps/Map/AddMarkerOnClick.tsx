import React from "react";
import { useMapEvents } from "react-leaflet";

import { RightWindowStates } from "@data/Maps/States";

import { useMapContext, useOverlayContext } from "@components/Maps/MapsProvider";

export function AddMarkerOnClick() {

    const { addMarker } = useMapContext();
    const { rightWindowState } = useOverlayContext();

    const enabled = React.useMemo(() => rightWindowState === RightWindowStates.Marker, [rightWindowState]);

    const map = useMapEvents({
        click(e) {
            if (!enabled) return;
            addMarker(e.latlng);
        },
    });

    React.useEffect(() => {
        const container = map.getContainer();

        if (!container) return;
            container.style.cursor = enabled ? "crosshair" : "";

        return () => {
            container.style.cursor = "";
        };
    }, [map, enabled]);

    return null;
}