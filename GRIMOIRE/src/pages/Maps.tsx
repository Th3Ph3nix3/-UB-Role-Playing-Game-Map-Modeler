import 'leaflet/dist/leaflet.css';
import './maps.css'

import { useState } from 'react';

import { ImageOverlay, MapContainer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

import { Container, ContainerPart } from '@components/containers/Containers.tsx';
import { MarkerEditor } from '@components/map-overlay/MarkerEditor';
import * as Icons from '@components/svg/index.ts';

type MarkerData = {
    position: L.LatLngExpression;
    title: string,
    subtitle?: string
    description?: string,
    color: string,
    iconId: string
}

let svgList = {
    marker: `<svg xmlns="http://www.w3.org/2000/svg" style="fill: {fillColor} !important;" viewBox='0 0 20 27'><path d="M9.08126 0.0138236C7.87356 0.150824 7.18276 0.297829 6.40226 0.587829C4.33512 1.36383 2.60543 2.78182 1.42945 4.67482C0.32203 6.46282 -0.18949 8.77783 0.0636299 10.8448C0.47496 14.1728 2.84801 18.7608 6.78196 23.8438C7.71016 25.0468 8.90716 26.4858 9.18136 26.7338C9.54526 27.0608 9.98826 27.0608 10.3521 26.7338C10.6264 26.4858 11.8234 25.0468 12.7516 23.8438C16.29 19.2718 18.5629 15.1168 19.2801 11.8888C19.4646 11.0608 19.5227 10.5238 19.5227 9.65883C19.5174 7.12683 18.5049 4.70682 16.675 2.88182C15.1668 1.36882 13.3896 0.45683 11.2961 0.11383C10.8004 0.0348298 9.43976 -0.0291764 9.08126 0.0138236ZM10.3838 4.89183C12.3508 5.15483 13.9803 6.56883 14.5129 8.47183C14.6553 8.97283 14.708 9.97982 14.6236 10.5288C14.3758 12.0898 13.3527 13.4608 11.9025 14.1678C11.0482 14.5838 10.1729 14.7418 9.28156 14.6418C8.58546 14.5628 8.23216 14.4628 7.63106 14.1678C6.18082 13.4608 5.15777 12.0898 4.90992 10.5288C4.82555 9.97982 4.87828 8.97283 5.02066 8.47183C5.67984 6.11983 8.00546 4.56483 10.3838 4.89183Z" /></svg>`,
    inter: `<svg xmlns="http://www.w3.org/2000/svg" style="fill: {fillColor} !important;" viewBox="280 0 960 1500"><path d="M750 1157.74c-59.22 0-107.23-48.01-107.23-107.23V812.27c0-40.77 9.33-78.88 27.75-113.27 15.62-29.17 37.96-55.73 66.42-78.95 43.84-35.77 94.95-58.65 144.37-80.78 78.77-35.27 111.7-53.8 111.7-77.25C993.01 328.03 884 219.01 750 219.01S506.99 328.02 506.99 462.02c0 59.22-48.01 107.23-107.23 107.23s-107.23-48.01-107.23-107.23 12.11-121.63 35.99-178.1c23.05-54.49 56.02-103.4 98-145.38s90.89-74.95 145.38-98C628.37 16.66 688.29 4.55 750 4.55s121.63 12.11 178.1 35.99c54.49 23.05 103.4 56.02 145.38 98s74.95 90.89 98 145.38c23.88 56.47 35.99 116.39 35.99 178.1 0 40.77-9.33 78.88-27.75 113.27-15.62 29.17-37.96 55.73-66.42 78.95-43.84 35.77-94.95 58.65-144.37 80.78-78.77 35.27-111.7 53.8-111.7 77.25v238.24c0 59.22-48.01 107.23-107.23 107.23m114.49 166.06c11.44 25.68 9.76 55.36-4.21 79.76C839.1 1440.55 797.66 1500 750 1500s-89.11-59.45-110.28-96.44c-13.97-24.4-15.65-54.07-4.21-79.76 19.51-43.81 63.44-74.35 114.49-74.35s94.98 30.54 114.49 74.35"/></svg>`,
    exclam: `<svg xmlns="http://www.w3.org/2000/svg" style="fill: {fillColor} !important;" viewBox="600 0 300 1500"><path d="M750 1157.74c-67.1 0-121.5-51.5-121.5-115.02V123.68C628.5 60.16 682.9 8.66 750 8.66s121.5 51.5 121.5 115.02v919.04c0 63.52-54.4 115.02-121.5 115.02m114.49 166.06c11.44 25.68 9.76 55.36-4.21 79.76C839.1 1440.55 797.66 1500 750 1500s-89.11-59.45-110.28-96.44c-13.97-24.4-15.65-54.07-4.21-79.76 19.51-43.81 63.44-74.35 114.49-74.35s94.98 30.54 114.49 74.35"/></svg>`,
    sword: `<svg xmlns="http://www.w3.org/2000/svg" style="fill: {fillColor} !important;" viewBox="400 0 650 1500"><path d="M446.88 516.82h122.44v740.39c0 25.02 8.16 49.37 23.24 69.34L723.52 1500l130.96-173.45a115.06 115.06 0 0 0 23.24-69.34V516.82h122.44c25 0 45.27-17.89 45.27-39.95v-39.83c0-22.06-20.27-39.95-45.27-39.95H863.63c-39.91 0-72.26-28.55-72.26-63.78V59.87C791.34 26.8 760.97 0 723.51 0s-67.83 26.8-67.83 59.87v273.44c0 35.22-32.35 63.78-72.26 63.78H446.89c-25 0-45.27 17.89-45.27 39.95v39.83c0 22.06 20.27 39.95 45.27 39.95Z"/></svg>`,
    shield: `<svg xmlns="http://www.w3.org/2000/svg" style="fill: {fillColor} !important;" viewBox="250 0 1000 1500"><path d="M276.52 67.04v1048.19c0 116.06 70.28 220.56 177.76 264.34l270.43 110.14c16.21 6.6 34.36 6.6 50.57 0l270.42-110.14c107.49-43.78 177.76-148.28 177.76-264.34V67.04c.01-37.02-30-67.04-67.02-67.04H343.56c-37.02 0-67.04 30.02-67.04 67.04m794.07 664h-167.3c-37.02 0-67.04 30.01-67.04 67.04v424.47c0 37.02-30.01 67.04-67.04 67.04H730.8c-37.02 0-67.04-30.01-67.04-67.04V798.08c0-37.02-30.01-67.04-67.04-67.04h-167.3c-37.02 0-67.04-30.01-67.04-67.04v-38.41c0-37.02 30.01-67.04 67.04-67.04h167.3c37.02 0 67.04-30.01 67.04-67.04V162.3c0-37.02 30.01-67.04 67.04-67.04h38.41c37.02 0 67.04 30.01 67.04 67.04v329.21c0 37.02 30.01 67.04 67.04 67.04h167.3c37.02 0 67.04 30.01 67.04 67.04V664c0 37.02-30.01 67.04-67.04 67.04"/></svg>`,
}

function createSvgIcon(iconId: string, color: string): L.DivIcon {
    const svg = (svgList as Record<string, string>)[iconId] ?? svgList.marker;

    return L.divIcon({
        className: '',
        html: L.Util.template(svg, { fillColor: color }),
        iconAnchor: [10, 20],
        popupAnchor: [0, -45],
        iconSize: [20, 20]
    });
}

export function Maps() {
    // --- Image ---
    const [imgUrl, setImgUrl] = useState<string>('');

    const img = new Image();
    img.src = '/Knight_Planisphere.png';
    img.onload = () => setImgUrl(img.src);

    const mapBounds = new L.LatLngBounds([0, 0], [img.naturalHeight + 100, img.naturalWidth + 100]);
    const imgBounds = new L.LatLngBounds([50, 50], [img.naturalHeight + 50, img.naturalWidth + 50]);
    const maxBounds = new L.LatLng((img.naturalHeight + 100) / 2, (img.naturalWidth + 100) / 2);


    // --- Markers ---
    const [markers, setMarkers] = useState<MarkerData[]>([]);
    const [draftMarker, setDraftMarker] = useState<Omit<MarkerData, 'position'>>({
        title: '',
        color: '#2F2727',
        iconId: 'marker'
    })


    // --- Overlay Windows ---
    // const [activeHomeMenu, setActiveHomeMenu] = useState<string>('');
    const [activeToolBtn, setActiveToolBtn] = useState<string>('');

    function handleToolBtn(event: React.MouseEvent<HTMLButtonElement>) {
        if (event.currentTarget.id === activeToolBtn) {
            setActiveToolBtn('');
        } else {
            setActiveToolBtn(event.currentTarget.id);
        }
    }

    return (    
        <>
            <MapContainer maxBounds={mapBounds} center={maxBounds} zoom={1} crs={L.CRS.Simple}>
                <ImageOverlay url={imgUrl} bounds={imgBounds} />

                <AddMarkerOnClick
                    enabled={activeToolBtn === 'addMarker-btn'}
                    onAdd={(latlng) => setMarkers((prev) => [...prev, {position: latlng, ...draftMarker}])}
                />

                {markers.map((data, i) => (
                    <Marker 
                        key={i} 
                        position={data.position} 
                        icon={createSvgIcon(data.iconId, data.color)}
                    >
                        <Popup>
                            <h3>{data.title}</h3>
                            {(data.subtitle) && <h4>{data.subtitle}</h4>}
                            {(data.description) && <p>{data.description}</p>}
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>

            <div id='map-overlay'>
                <Container id='homebar' direction='row' theme='dark-2'>
                    <div className='container-part row'>
                        <button>
                            <Icons.Home /></button>
                        <button>
                            <Icons.Setting /></button>
                        <button>
                            <Icons.Help /></button>
                    </div>
                </Container>
                <Container id='layerbar' direction='row' theme='dark-1'>
                    <div className='container-part row'>
                        <button>
                            <Icons.Marker /></button>
                        <button>
                            <Icons.Workplace /></button>
                        <button>
                            <Icons.Map /></button>
                    </div>
                </Container>
                <Container id='toolbar' direction='row' theme='bright-2'>
                    <ContainerPart direction='row'>
                        <button>
                            <Icons.BackArrow /></button>
                        <button>
                            <Icons.ForthArrow /></button>
                    </ContainerPart>
                    <ContainerPart direction='row'>
                        <button id='cursor-btn' onClick={handleToolBtn}>
                            <Icons.Cursor /></button>
                        <button id='addMarker-btn' onClick={handleToolBtn}>
                            <Icons.Add /></button>
                    </ContainerPart>
                </Container>

                {activeToolBtn === 'addMarker-btn' && 
                <MarkerEditor 
                    value={draftMarker}
                    onChange={(partial) => setDraftMarker((prev) => ({...prev, ...partial}))}/>}
            </div>
        </>
    )
}

function AddMarkerOnClick({ enabled, onAdd }: { enabled: boolean; onAdd: (latlng: L.LatLng) => void; }) {
  const map = useMapEvents({
    click(e) {
      if (!enabled) return;
      onAdd(e.latlng);
    },
  });

  if (enabled) {
    map.getContainer().style.cursor = 'crosshair';
  } else {
    map.getContainer().style.cursor = '';
  }

  return null;
}
