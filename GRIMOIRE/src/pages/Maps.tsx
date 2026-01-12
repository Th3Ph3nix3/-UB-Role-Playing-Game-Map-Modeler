import 'leaflet/dist/leaflet.css';

import { MapsProvider } from '@components/Maps/MapsProvider';
import { Map } from '@components/Maps/Map/Map.tsx';
import { Overlay } from '@components/Maps/Overlay/Overlay.tsx';

export function Maps({ mapPath }: { mapPath: string }) {

    return (
        <MapsProvider>
            <Map mapPath={mapPath} />
            <Overlay />
        </MapsProvider>
    )
}
