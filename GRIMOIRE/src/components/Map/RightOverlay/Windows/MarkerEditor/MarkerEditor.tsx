import styles from '@components/Map/Modules/windows.module.css';
import './markerEditor.css';

import type { MarkerData, MarkerDraftData } from '@data/Maps/MapsTypes.ts';

import React from 'react';
import L from 'leaflet';

import { useMapEvent } from 'react-leaflet';
import { v4 as uuid } from 'uuid';

import { ICONS, SWATCHES } from '@data/Maps/DisplayData';

import { Container, ContainerPart } from "@components/Common/Containers/Containers";
import { TextInputField, TextAreaField } from '@components/Common/Fields/Fields.tsx';
import { LabelFrame } from '@components/Common/LabelFrame/LabelFrame.tsx';
import { IconButton } from '@components/Common/IconButton/IconButton';
import * as Icons from '@components/Common/SVG';

import { IconPreview } from './IconPreview.tsx'
import { IconPicker, ColorPicker } from './Pickers.tsx';

export type MarkerEditorProps = React.ComponentProps<'div'> & {
    setMarkers: (newMarkers: MarkerData[] | ((prev: MarkerData[]) => MarkerData[])) => void,
    selectedMarker?: MarkerData | undefined,
    isEditing?: boolean,
};

enum ModsStates {
    Icons = 'Icons',
    Colors = 'Colors',
}

export function MarkerEditor({ setMarkers, selectedMarker, isEditing = false, ...remain }: MarkerEditorProps) {

    ////////////// MAP HOOKS //////////////

    if (!isEditing) useMapEvent('click', (e) => addMarker(markerDraft, e.latlng));

    ////////////// DRAFT LOGIC //////////////

    // Default state of markerDraft (for a new marker)
    const emptyDraft: MarkerDraftData = {
        title: undefined,
        subtitle: undefined,
        description: undefined,
        color: "#403636",
        iconId: "marker",
    };

    // Function to manage the markerDraft state when the clicked marker change
    const toDraft = React.useCallback((marker?: MarkerData): MarkerDraftData => {
        if (!marker) return emptyDraft;

        return {
            title: marker.title,
            subtitle: marker.subtitle,
            description: marker.description,
            color: marker.color,
            iconId: marker.iconId,
        };
    }, []);

    const [markerDraft, setMarkerDraft] = React.useState<MarkerDraftData>(toDraft(selectedMarker));
    
    // Stable method to partially update the markerDraft
    const updateMarkerDraft = React.useCallback((partial: Partial<MarkerDraftData>) => {
        setMarkerDraft(prev =>
            ({...prev, ...partial})
        );
    }, []);

    ////////////// MARKER LOGIC //////////////

    // Stable method to add a new marker based on the current markerDraft
    const addMarker = React.useCallback((draft: MarkerDraftData, latLng: L.LatLng) => {

        setMarkers(prev => [...prev,
            {
                id: uuid().toString(),
                position: [latLng.lat, latLng.lng],

                title: draft.title ?? '',
                subtitle: draft.subtitle ?? '',
                description: draft.description ?? '',
                color: draft.color,
                iconId: draft.iconId,
            },
        ]);
    }, []);

    // Unstable method to update a marker on the map
    const updateMarker = React.useCallback((partial: Partial<Omit<MarkerData, 'id'>>) => {

        if (!selectedMarker) return;

        setMarkers(prev => 
            prev.map(marker => 
                marker.id === selectedMarker.id ? 
                { ...marker, ...partial } : marker
        ));
    }, [selectedMarker?.id])
    
    // Unstable method (see updateMarker) to manage to data update operated with the window
    const updating = React.useCallback((partial: Partial<Omit<MarkerData, 'id'>>) => {
        if (isEditing) updateMarker(partial);
        updateMarkerDraft(partial);
    }, [selectedMarker?.id]);

    ////////////// EFFECTS LOGIC //////////////

    // Reset the markerDraft state when the selected marker change
    React.useEffect(() => {
        setMarkerDraft(isEditing && selectedMarker ? toDraft(selectedMarker) : emptyDraft);
    }, [selectedMarker?.id])

    ////////////// UI SETTINGS //////////////
    
    // Manage which menu is open (icons or colors)
    const [activeMod, setActiveMod] = React.useState<ModsStates>(ModsStates.Icons);
    
    // Manage the previw to dynamically change the icon preview 
    // and select the correct icon when the window is opened
    const SelectedIcon = React.useMemo(() => ICONS.find(icon => icon.id === markerDraft.iconId) ?? ICONS[0], [markerDraft.iconId]);

    return (
        <Container id={!isEditing ? 'marker-creator' : 'marker-editor'} direction='column' theme='dark-2' divise className={styles.Window} {...remain}>

            <label className={styles.Title}>{isEditing ? 'Editing : ' + (selectedMarker?.title ? selectedMarker?.title : 'Marker') : 'Creating'}</label>

            {isEditing ? 
            <ContainerPart direction='row' className='actions'>
                <IconButton><Icons.Hide /></IconButton>
                <IconButton><Icons.Player /></IconButton>
                <IconButton><Icons.Lock /></IconButton>
                <IconButton><Icons.Duplicate /></IconButton>
                <IconButton><Icons.Save /></IconButton>
                <IconButton><Icons.Delete /></IconButton>
            </ContainerPart>
            : null
            }

            <LabelFrame label='Apparence' titleClass={styles.SubTitle} frameClass='part display'>
                <IconPreview Icon={SelectedIcon.SVG} color={markerDraft.color} className='preview' />
                <div className='mods'>
                    {(activeMod === ModsStates.Icons) ?
                    <IconPicker 
                        icons={ICONS} 
                        defaultActiveValue={SelectedIcon.id}
                        PickIcon={id => updating({ iconId: id })}
                        className='picker'
                    />
                    :
                    <ColorPicker
                        colors={SWATCHES} 
                        defaultActiveValue={markerDraft.color}
                        PickColor={color => { updating({ color: color }); }}
                        className='picker'
                    />
                    }
                    <div className='modsButtons'>
                        <button 
                            className={ (activeMod === ModsStates.Icons) ? 'active' : '' }
                            onClick={ () => setActiveMod(ModsStates.Icons) }
                        ><Icons.Marker /></button>
                        <button
                            className={ (activeMod === ModsStates.Colors) ? 'active' : '' }
                            onClick={ () => setActiveMod(ModsStates.Colors) }
                        ><Icons.Palette /></button>
                    </div>
                </div>
            </LabelFrame>

            <LabelFrame label='Contenu' titleClass={styles.SubTitle} frameClass='part content'>
                <LabelFrame label='Titre'>
                    <TextInputField 
                        placeholder="Entrez un titre"
                        value={markerDraft.title ?? ''}
                        onTextChange={newTitle => { updating({ title: newTitle }) }}
                    />
                </LabelFrame>
                <LabelFrame label='Sous-Titre' isCollapsable>
                    <TextInputField 
                        placeholder="Entrez un sous-titre"
                        value={markerDraft.subtitle ?? ''}
                        onTextChange={newSubTitle => { updating({ subtitle: newSubTitle }) }}    
                    />
                </LabelFrame>
                <LabelFrame label='Description' isCollapsable>
                    <TextAreaField
                        placeholder="Entrez une description"
                        value={markerDraft.description ?? ''}
                        onTextChange={newDesc => { updating({ description: newDesc }) }}
                    />
                </LabelFrame>
            </LabelFrame>
        </Container>
    )
};