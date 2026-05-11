import styles from '@components/Map/Modules/windows.module.css';
import './markerCreator.css';

import type { MarkerData, MarkerDraftData } from '@data/Maps/MapsTypes.ts';
import type { HistoryMethods } from '@hooks/Maps/useMapHistory.ts';

import React from 'react';
import L from 'leaflet';

import { useMapEvent } from 'react-leaflet';
import { v4 as uuid } from 'uuid';

import { ICONS, SWATCHES } from '@data/Maps/DisplayData';

import { Container } from "@components/Common/Containers/Containers";
import { TextInputField, TextAreaField } from '@components/Common/Fields/Fields.tsx';
import { LabelFrame } from '@components/Common/LabelFrame/LabelFrame.tsx';
import * as Icons from '@components/Common/SVG';

import { IconPreview } from '../IconPreview.tsx'
import { IconPicker, ColorPicker } from '../Pickers.tsx';

export type MarkerEditorProps = React.ComponentProps<'div'> & {
    commit: HistoryMethods['commit'],
};

enum ModsStates {
    Icons = 'Icons',
    Colors = 'Colors',
}

export function MarkerCreator({ commit, ...remain }: MarkerEditorProps) {

    ////////////// MAP HOOKS //////////////

    useMapEvent('click', (e) => addMarker(markerDraft, e.latlng));

    ////////////// DRAFT LOGIC //////////////

    // Default state of markerDraft (for a new marker)
    const emptyDraft: MarkerDraftData = {
        title: undefined,
        subtitle: undefined,
        description: undefined,
        color: "#403636",
        iconId: "marker",
    };

    const [markerDraft, setMarkerDraft] = React.useState<MarkerDraftData>(emptyDraft);
    
    // Stable method to partially update the markerDraft
    const updateMarkerDraft = React.useCallback((partial: Partial<MarkerDraftData>) => {

        setMarkerDraft(prev => ({...prev, ...partial}));

    }, []);

    ////////////// MARKER LOGIC //////////////

    // Stable method to add a new marker based on the current markerDraft
    const addMarker = React.useCallback((draft: MarkerDraftData, latLng: L.LatLng) => {

        const newMarker: MarkerData = {
            id: uuid().toString(),
            position: [latLng.lat, latLng.lng],

            title: draft.title ?? '',
            subtitle: draft.subtitle ?? '',
            description: draft.description ?? '',
            color: draft.color,
            iconId: draft.iconId,
        };

        commit(prev => [...prev, newMarker]);

    }, [commit]);

    ////////////// UI SETTINGS //////////////
    
    // Manage which menu is open (icons or colors)
    const [activeMod, setActiveMod] = React.useState<ModsStates>(ModsStates.Icons);
    
    // Manage the previw to dynamically change the icon preview 
    // and select the correct icon when the window is opened
    const SelectedIcon = React.useMemo(() => ICONS.find(icon => icon.id === markerDraft.iconId) ?? ICONS[0], [markerDraft.iconId]);

    return (
        <Container id='marker-creator' direction='column' theme='dark-2' divise className={styles.Window} {...remain}>

            <label className={styles.Title}>Creating</label>

            <LabelFrame label='Apparence' titleClass={styles.SubTitle} frameClass='part display'>
                <IconPreview Icon={SelectedIcon.SVG} color={markerDraft.color} className='preview' />
                <div className='mods'>
                    {(activeMod === ModsStates.Icons) ?
                    <IconPicker 
                        icons={ICONS} 
                        defaultActiveValue={SelectedIcon.id}
                        PickIcon={id => updateMarkerDraft({ iconId: id })}
                        className='picker'
                    />
                    :
                    <ColorPicker
                        colors={SWATCHES} 
                        defaultActiveValue={markerDraft.color}
                        PickColor={color => { updateMarkerDraft({ color: color }); }}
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
                        onTextChange={newTitle => { updateMarkerDraft({ title: newTitle }) }}
                    />
                </LabelFrame>
                <LabelFrame label='Sous-Titre' isCollapsable>
                    <TextInputField 
                        placeholder="Entrez un sous-titre"
                        value={markerDraft.subtitle ?? ''}
                        onTextChange={newSubTitle => { updateMarkerDraft({ subtitle: newSubTitle }) }}    
                    />
                </LabelFrame>
                <LabelFrame label='Description' isCollapsable>
                    <TextAreaField
                        placeholder="Entrez une description"
                        value={markerDraft.description ?? ''}
                        onTextChange={newDesc => { updateMarkerDraft({ description: newDesc }) }}
                    />
                </LabelFrame>
            </LabelFrame>
        </Container>
    )
};