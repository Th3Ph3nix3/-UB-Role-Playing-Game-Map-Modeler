import type { MapData, MarkerData, MarkerDraftData } from '@data/Maps/Types';
import { RightWindowStates, MarkerStates, LeftWindowStates } from '@data/Maps/States';

import React from 'react';
import L from 'leaflet';

import { v4 as uuid } from 'uuid';

import { useGame } from "@components/context/GameInfoContext";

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

    uploadMapImage: (file: File) => void,
}

const MapContext = React.createContext<MapContextType | undefined>(undefined);


interface OverlayContextType {

    isView: boolean,

    rightWindowState: RightWindowStates,
    setRightWindowState: (newState: RightWindowStates) => void,

    leftWindowState: LeftWindowStates,
    setLeftWindowState: (newState: LeftWindowStates) => void,

    switchIsView: () => void,
}

const OverlayContext = React.createContext<OverlayContextType | undefined>(undefined);

export function MapsProvider({ children }: { children: React.ReactNode }) {

    const { game } = useGame();

    // ================ InputContext ================

    // ====== States ======

    const [selectedMarkerId, setSelectedMarkerId] = React.useState<string | null>(null);
    const saveTimeoutRef = React.useRef<number | null>(null);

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

    const [mapImg, setMapImg] = React.useState<MapData>({ id: '', name: '', url: null });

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
            state: MarkerStates.Created,
        },
        ]);

    }, [markerDraft]);

    const updateMarker = React.useCallback((partial: Partial<Omit<MarkerData, "id">>) => {
        if (!selectedMarkerId) return;

        setMarkers((prev) =>
            prev.map((marker) =>
                marker.id === selectedMarkerId ? { ...marker, ...partial } : marker
            )
        );

        // Annule le timeout précédent s'il existe
        if (saveTimeoutRef.current !== null) {
            clearTimeout(saveTimeoutRef.current);
        }

        // Programme un nouveau timeout de 5s
        const timeoutId = window.setTimeout(() => {
            // On utilise l'id courant au moment de l'exécution
            if (!selectedMarkerId) {
                console.error("Aucun marker sélectionné au moment de la sauvegarde");
                return;
            }
            UpdateMarkerBDD(selectedMarkerId);
        }, 5000);

        saveTimeoutRef.current = timeoutId;
    },
        [selectedMarkerId]
    );

    const removeMarker = React.useCallback(() => {
        if (!selectedMarkerId) return;
        setMarkers(prev =>
            prev.filter(marker =>
                marker.id !== selectedMarkerId
            ));
        DeleteMarkerBDD();
        setSelectedMarkerId(null);
    }, [selectedMarkerId]);

    const updateMarkerDraft = React.useCallback((partial: Partial<MarkerDraftData>) => {
        setMarkerDraft(prev =>
            ({ ...prev, ...partial })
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

    // =============== Liaison BDD ================

    React.useEffect(() => {
        const newMarkers = markers.filter(
            marker => marker.state === MarkerStates.Created
        );

        if (newMarkers.length === 0) return;

        newMarkers.forEach(marker => {
            const requestOptions = {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id_marker: marker.id,
                    id_map: game?.id_game,
                    icon_id: marker.iconId,
                    color: marker.color,
                    title: marker.title,
                    subtitle: marker.subtitle,
                    description: marker.description,
                    coord_x: marker.position[0],
                    coord_y: marker.position[1],
                })
            };

            fetch('http://localhost/api/markers', requestOptions)
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`Erreur HTTP: ${response.status}`);
                    }
                    return response.json();
                })
                .then(data => {
                    console.log("Succès:", data);
                })
                .then(() => {
                    setMarkers(prev =>
                        prev.map(m =>
                            m.id === marker.id
                                ? { ...m, state: MarkerStates.Deactivated }
                                : m
                        )
                    );
                })
                .catch(error => {
                    console.error("Erreur:", error);
                });
        });
    }, [markers]);

    React.useEffect(() => {
        const requestOptions = {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        }
        fetch('http://localhost/api/markers?id_map=' + game?.id_game, requestOptions)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Erreur HTTP: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                console.log("Succès:", data);

                const apiItems = data.data?.items ?? [];

                const loadedMarkers: MarkerData[] = apiItems.map((item: any) => ({
                    id: item.id_marker,
                    position: [item.coord_x, item.coord_y],
                    title: item.title ?? '',
                    subtitle: item.subtitle ?? '',
                    description: item.description ?? '',
                    color: item.color,
                    iconId: item.icon_id,
                    isDraggable: false,
                    state: MarkerStates.Idle,
                }));

                setMarkers(loadedMarkers);
            })
            .catch(error => {
                console.error("Erreur:", error);
            });
    }, [])

    const DeleteMarkerBDD = async (): Promise<void> => {
        if (!selectedMarkerId) {
            console.error("Aucun marker sélectionné");
            return;
        }

        try {
            const getRes = await fetch(
                `http://localhost/api/markers?id_marker=${selectedMarkerId}`,
                {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' },
                }
            );

            if (!getRes.ok) {
                throw new Error(`Erreur GET: ${getRes.status} - ${getRes.statusText}`);
            }

            const getData = await getRes.json();
            const Marker_idBDD = getData.data?.items?.[0]?.id;

            if (!Marker_idBDD) {
                throw new Error("Marker non trouvé dans la base de données");
            }

            const delRes = await fetch(
                `http://localhost/api/markers/${Marker_idBDD}`,
                {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                }
            );

            if (!delRes.ok) {
                throw new Error(`Erreur DELETE: ${delRes.status} - ${delRes.statusText}`);
            }

            const deleteData = await delRes.json();
            console.log("Suppression réussie:", deleteData);

        } catch (error) {
            console.error("Erreur lors de la suppression:", error);
        }
    };

    const UpdateMarkerBDD = React.useCallback(async (selectedMarkerId: string) => {
        if (!selectedMarkerId) {
            console.error("Aucun marker sélectionné");
            return;
        }

        // Récupérer le marker dans le state (titre, description, position, etc.)
        const markerToUpdate = markers.find(m => m.id === selectedMarkerId);
        if (!markerToUpdate) {
            console.error("Marker sélectionné introuvable dans le state");
            return;
        }

        try {
            // 1) GET pour retrouver l'id numérique en BDD à partir de id_marker (UUID)
            const getRes = await fetch(
                `http://localhost/api/markers?id_marker=${selectedMarkerId}`,
                {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' },
                }
            );

            if (!getRes.ok) {
                throw new Error(`Erreur GET: ${getRes.status} - ${getRes.statusText}`);
            }

            const getData = await getRes.json();
            const markerIdBDD = getData.data?.items?.[0]?.id;

            if (!markerIdBDD) {
                throw new Error("Marker non trouvé dans la base de données");
            }

            // 2) Préparer les données à mettre à jour
            const body = {
                id_marker: markerToUpdate.id,       // UUID
                id_map: game?.id_game,                          // à adapter si dynamique
                icon_id: markerToUpdate.iconId,
                color: markerToUpdate.color,
                title: markerToUpdate.title,
                subtitle: markerToUpdate.subtitle,
                description: markerToUpdate.description,
                coord_x: markerToUpdate.position[0],
                coord_y: markerToUpdate.position[1],
            };

            const putRes = await fetch(
                `http://localhost/api/markers/${markerIdBDD}`,
                {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(body),
                }
            );

            if (!putRes.ok) {
                throw new Error(`Erreur PUT: ${putRes.status} - ${putRes.statusText}`);
            }

            const putData = await putRes.json();
            console.log("Mise à jour réussie:", putData);
        } catch (error) {
            console.error("Erreur lors de la mise à jour:", error);
        }
    }, [selectedMarkerId, markers]);

    const uploadMapImage = React.useCallback(async (file: File) => {
        const formData = new FormData();
        formData.append('image', file);
        formData.append('map_name', file.name);
        formData.append('id_game', game?.id_game?.toString() || '');

        try {
            const res = await fetch('http://localhost/api/maps/upload', {
                method: 'POST',
                body: formData,
            });
            const data = await res.json();

            if (data.status === 'success') {
                setMapImg({
                    id: data.data.id_map.toString(),
                    name: file.name,
                    url: `http://localhost/api/maps/image?id=${data.data.id_map}`
                });
                console.log('Map uploadée:', data.data);
            } else {
                console.error('Upload échoué:', data);
            }
        } catch (error) {
            console.error('Erreur:', error);
        }
    }, [game?.id_game]);

    React.useEffect(() => {
        if (!game?.id_game) return;

        fetch(`http://localhost/api/maps?id_game=${game.id_game}`)
            .then(res => res.json())
            .then(data => {
                if (data.data?.items?.length > 0) {
                    const firstMap = data.data.items[0];
                    setMapImg({
                        id: firstMap.id_map.toString(),
                        name: firstMap.map_name || firstMap.map_name,
                        url: `http://localhost/api/maps/image?id=${firstMap.id_map}`
                    });
                    console.log('Map chargée:', firstMap);
                }
            })
            .catch(err => console.error('Chargement maps échoué:', err));
    }, [game?.id_game]);

    return (
        <InputContext.Provider value={{
            selectedMarkerId, setSelectedMarkerId
        }}>
            <MapContext.Provider value={{
                markers, addMarker, updateMarker, removeMarker,
                markerDraft, setMarkerDraft, updateMarkerDraft,
                mapImg, setMapImg, uploadMapImage,
            }}>
                <OverlayContext.Provider value={{
                    isView, switchIsView,
                    rightWindowState, setRightWindowState,
                    leftWindowState, setLeftWindowState,
                }}>
                    {children}
                </OverlayContext.Provider>
            </MapContext.Provider>
        </InputContext.Provider >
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