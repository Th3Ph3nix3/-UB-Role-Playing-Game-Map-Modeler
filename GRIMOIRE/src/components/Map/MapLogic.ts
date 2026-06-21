import React from 'react';
import L from 'leaflet';

import { useMap } from 'react-leaflet';

import useMapStore from './Stores/useMapStore';
import useMarkerStore from './Stores/useMarkerStore';
import type { MapsChangeEvent, MapSnapshot, MapData, MarkerData, MarkersEvent, HistoryData } from '@data/Maps/MapsTypes';

import { useGame } from '@components/context/GameInfoContext';

export const MapLogic = React.memo(() => {

    //#region ------------- HOOK & STORE -------------

    const map = useMap();

    const { game } = useGame();

    const setSelectedMapId = useMapStore(state => state.setSelectedMapId);
    const getSelectedMap = useMapStore(state => state.getSelectedMap);
    const loadMaps = useMapStore(state => state.loadMapsData)
    const updateMapSnapshot = useMapStore(state => state.updateMapSnapshot);

    const getSnapshot = useMarkerStore(state => state.getSnapshot);
    const loadSnapshot = useMarkerStore(state => state.loadSnapshot);
    const setSelectedMarkerId = useMarkerStore(state => state.setSelectedMarkerId);
    const getSelectedMarker = useMarkerStore(state => state.getSelectedMarker);
    const clearSelectedMarkerId = useMarkerStore(state => state.clearSelectedMarkerId);

    //#endregion


    //#region ------------- HANDLES -------------

    // Apply the logic between stores
    // Also contains API calls relative to store change.

    /**
     * Callback called when maps data is changed.
     */
    const handleOnMapChange = async (event: MapsChangeEvent | null) => {
        if (!event) return;

        const requestOptions = { headers: { "Content-Type": "application/json" } };

        if (event.type === 'add') {
            try {
                // Récupère le blob depuis l'URL locale créée par createObjectURL
                const blob = await fetch(event.newMap.url).then(r => r.blob());

                const formData = new FormData();
                formData.append('image', blob, event.newMap.name);
                formData.append('map_name', event.newMap.name);
                formData.append('id_game', String(game?.id_game));

                const res = await fetch("http://localhost/api/maps/upload", {
                    method: "POST",
                    body: formData,
                });

                if (!res.ok) throw new Error("Erreur upload map");

                const data = await res.json();

                // Resync l'id local avec l'id BDD
                // On met à jour la map dans le store avec le bon id
                const { mapsData } = useMapStore.getState();
                const synced = mapsData.map(m =>
                    m.id === event.newMap.id
                        ? { ...m, id: String(data.data.id_map) }
                        : m
                );

                loadMaps(synced, false);
                setSelectedMapId(String(data.data.id_map));

            } catch (error) {
                console.error(error);
            }
        }

        else if (event.type === 'update' && event.changes.name !== undefined) {
            fetch(`http://localhost/api/maps/${event.id}`, {
                method: "PUT",
                ...requestOptions,
                body: JSON.stringify({ map_name: event.changes.name }),
            }).catch((error) => console.error("Erreur update map:", error));
        }

        else if (event.type === 'remove') {
            fetch(`http://localhost/api/maps/${event.id}`, {
                method: "DELETE",
                ...requestOptions,
            }).catch((error) => console.error("Erreur delete map:", error));
        }
    };

    /**
     * Callback called when the selected map is changed.
     * Update the ImageOverlay Image and so update the image displayed as a map.
     */
    const handleSelectedMapChange = () => {
        
        // Cleans the map of any layer to avoid conflict
        map.eachLayer(layer => {
            if (layer instanceof L.ImageOverlay) {
                map.removeLayer(layer);
            }
        });

        const activeMap = getSelectedMap();
        if (!activeMap) return;

        L.imageOverlay(activeMap.url, activeMap.bounds).addTo(map);

        map.setMaxBounds(activeMap.bounds);
        map.invalidateSize();
        map.fitBounds(activeMap.bounds);

        const markersSnap = [...activeMap.mapSnapshot.markersData];
        const historySnap = activeMap.mapSnapshot.history;

        loadSnapshot(markersSnap, historySnap);
        clearSelectedMarkerId();
    };

    /**
     * Callback called on any history change.
     * Save the current snapshot to the selected map.
     */
    const handleHistoryChange = (event: MarkersEvent | null) => {

        const activeMap = getSelectedMap();
        if (!activeMap) return;

        const { markers, history } = getSnapshot();

        const newSnapshot: Readonly<MapSnapshot> = {
            markersData: [...markers],
            history: history
        }

        updateMapSnapshot(newSnapshot);

        // API CALL RELATIVE TO MARKER CHANGE
        if (!event) return;

        const requestOptions = { headers: { "Content-Type": "application/json" } };

        if (event.type === 'add') {
            const m = event.newMarker;
            fetch("http://localhost/api/markers", {
                method: "POST",
                ...requestOptions,
                body: JSON.stringify({
                    id_map: Number(activeMap.id),
                    title: m.title ?? "",
                    subtitle: m.subtitle ?? "",
                    description: m.description ?? "",
                    color: m.color,
                    icon_id: m.iconId,
                    coord_x: m.position.lng,
                    coord_y: m.position.lat,
                }),
            })
            .then(res => (res.ok ? res.json() : null))
            .then(data => {
                if (!data) return;
                const serverId = String(data.data.id);
                const oldId = m.id;

                const { markersData, history } = useMarkerStore.getState();
                const syncedMarkers = markersData.map(marker => marker.id === m.id ? { ...m, id: String(data.data.id) } : marker);
                
                const replaceEventIds = (event: MarkersEvent | null) => {
                    if (!event) return event;

                    if (event.type === 'add') return event.newMarker.id === oldId 
                                                ? { ...event, id: serverId, newMarker: { ...event.newMarker, id: serverId } }: event;

                    if (event.type === 'update') return event.id === oldId ? { ...event, id: serverId } : event;

                    if (event.type === 'remove') return event.removedMarker.id === oldId 
                                                ? { ...event, id: serverId, removedMarker: { ...event.removedMarker, id: serverId } }: event;

                    return event;
                }

                const syncedHistory: HistoryData = {
                    past: history.past.map(h => ({ ...h, event: replaceEventIds(h.event) })),
                    present: {
                        markersData: history.present.markersData.map(marker => marker.id === oldId ? { ...marker, id: serverId } : marker),
                        event: replaceEventIds(history.present.event),
                    },
                    future: history.future.map(h => ({ ...h, event: replaceEventIds(h.event) })),
                };

                loadSnapshot(syncedMarkers, syncedHistory);
                setSelectedMarkerId(serverId);
            })
            .catch((error) => console.error("Erreur add marker:", error));
        }

        else if (event.type === 'update') {
            const changes = event.changes;
            
            const payload: Record<string, unknown> = {
                ...(changes.title !== undefined && { title: changes.title }),
                ...(changes.subtitle !== undefined && { subtitle: changes.subtitle }),
                ...(changes.description !== undefined && { description: changes.description }),
                ...(changes.color !== undefined && { color: changes.color }),
                ...(changes.iconId !== undefined && { icon_id: changes.iconId }),
                ...(changes.position !== undefined && { coord_x: changes.position.lng, coord_y: changes.position.lat }),
            };

            // If there is nothing to update, don't call the API
            if (Object.keys(payload).length === 0) return;

            fetch(`http://localhost/api/markers/${event.id}`, {
                method: "PUT",
                ...requestOptions,
                body: JSON.stringify(payload),
            }).catch((error) => console.error("Erreur update marker:", error));
        }

        else if (event.type === 'remove') {
            fetch(`http://localhost/api/markers/${event.id}`, {
                method: "DELETE",
                ...requestOptions,
            }).catch((error) => console.error("Erreur delete marker:", error));
        }

    };

    const handleSelectedMarkerIdChange = () => {

        const selectedMarker = getSelectedMarker();

        if (!selectedMarker) return;

        map.setView(selectedMarker.position);
    };

    useMapStore(state => state.onMapsDataChange = handleOnMapChange);
    useMapStore(state => state.onSelectedMapChange = handleSelectedMapChange);

    // Ensure we apply the currently selected map if it was set earlier
    React.useEffect(() => {
        handleSelectedMapChange();
    }, []);

    useMarkerStore(state => state.onHistoryChange = handleHistoryChange);
    useMarkerStore(state => state.onSelectedMarkerIdChange = handleSelectedMarkerIdChange);

    //#endregion


    //#region ------------- DATA LOADING -------------

    React.useEffect(() => {

        if (!game?.id_game) return;

        const requestOptions = {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        };

        fetch(`http://localhost/api/maps?id_game=${game.id_game}`, requestOptions)
        .then((res) => {
            if (!res.ok) throw new Error("Erreur maps");
            return res.json();
        })
        .then((mapsData) => {
            
            const maps = mapsData.data.items as {
                id_map: number;
                map_name: string;
                image_url: string;
            }[];

            return Promise.all(
                maps.map((map) =>
                    fetch(`http://localhost/api/markers?id_map=${map.id_map}`, requestOptions)
                        .then((res) => (res.ok ? res.json() : null))
                        .then((markersData) => {
                            
                            const markers = (markersData?.data?.items ?? []) as {
                                id: string;
                                title: string;
                                subtitle: string;
                                description: string;
                                color: string;
                                icon_id: string;
                                coord_x: number;
                                coord_y: number;
                            }[];

                            return new Promise<MapData>((resolve) => {
                                const img = new Image();

                                img.onload = () => {
                                    const width = img.naturalWidth;
                                    const height = img.naturalHeight;
                                    const bounds = new L.LatLngBounds([0, 0], [height, width]);

                                    const markersForSnapshot: MarkerData[] = markers.map((m) => ({
                                        id: m.id,
                                        position: { lat: m.coord_y, lng: m.coord_x } as L.LatLng,
                                        title: m.title,
                                        subtitle: m.subtitle,
                                        description: m.description,
                                        color: m.color,
                                        iconId: m.icon_id,
                                    }));

                                    resolve({
                                        id: String(map.id_map),
                                        name: map.map_name,
                                        url: map.image_url,
                                        width,
                                        height,
                                        bounds,
                                        mapSnapshot: {
                                            markersData: markersForSnapshot,
                                            history: {
                                                past: [],
                                                present: { markersData: markersForSnapshot, event: null },
                                                future: [],
                                            },
                                        },
                                    });
                                };

                                img.onerror = () => {
                                    resolve({
                                        id: String(map.id_map),
                                        name: map.map_name,
                                        url: map.image_url,
                                        width: 1000,
                                        height: 1000,
                                        bounds: new L.LatLngBounds([0, 0], [1000, 1000]),
                                        mapSnapshot: {
                                            markersData: [],
                                            history: {
                                                past: [],
                                                present: { markersData: [], event: null },
                                                future: [],
                                            },
                                        },
                                    });
                                };

                                img.src = map.image_url;
                            });
                        })
                )
            );
        })
        .then((loadedMaps) => {
            loadMaps(loadedMaps);
        })
        .catch((error) => console.error("Erreur chargement maps/markers:", error));
    }, []);
    
    return null
});

//#endregion
