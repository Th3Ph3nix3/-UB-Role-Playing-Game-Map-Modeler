import styles from '@components/Map/Modules/windows.module.css';
import './markerEditor.css';

import type { MarkerData, MarkerDraftData } from '@data/Maps/MapsTypes.ts';
import type { HistoryMethods } from '@hooks/Maps/useMapHistory.ts';

import React from 'react';

import { ICONS, SWATCHES } from '@data/Maps/DisplayData';

import { useOverlayContext } from '@components/Map/Overlay.tsx';
import { Container, ContainerPart } from "@components/Common/Containers/Containers";
import { TextInputField, TextAreaField } from '@components/Common/Fields/Fields.tsx';
import { LabelFrame } from '@components/Common/LabelFrame/LabelFrame.tsx';
import { IconButton } from '@components/Common/IconButton/IconButton';
import * as Icons from '@components/Common/SVG';

import { IconPreview } from '../IconPreview.tsx'
import { IconPicker, ColorPicker } from '../Pickers.tsx';

export type MarkerEditorProps = React.ComponentProps<'div'> & {
    selectedMarker: MarkerData | undefined,
    commit: HistoryMethods['commit'],
    debouncedCommit: HistoryMethods['debouncedCommit'],
};

enum ModsStates {
    Icons = 'Icons',
    Colors = 'Colors',
}

export function MarkerEditor({ selectedMarker, commit, debouncedCommit, ...remain }: MarkerEditorProps) {

    ////////////// CONTEXT //////////////
    
    const { getTooltipHandlers } = useOverlayContext();

    ////////////// MARKER LOGIC //////////////

    /**
     * Unstable method to update the selected marker
     */
    const updateMarker = React.useCallback((partial: Partial<MarkerDraftData>, debounced: boolean = false) => {

        if (!selectedMarker) return;

        if (!debounced) commit(prev => prev.map(marker => marker.id === selectedMarker.id ? { ...marker, ...partial } : marker));
        else debouncedCommit(prev => prev.map(marker => marker.id === selectedMarker.id ? { ...marker, ...partial } : marker));

    }, [selectedMarker?.id])

    /**
     * Unstable method to delete the selected marker
     */
    const deleteMarker = React.useCallback(() => {

        if (!selectedMarker) return;

        commit(prev => prev.filter(marker => marker.id !== selectedMarker.id));

    }, [selectedMarker?.id])

    ////////////// UI SETTINGS //////////////
    
    // Manage which menu is open (icons or colors)
    const [activeMod, setActiveMod] = React.useState<ModsStates>(ModsStates.Icons);
    
    /**
     * Manage the previw to dynamically change the icon preview 
     * and select the correct icon when the window is opened
     */
    const SelectedIcon = React.useMemo(() => ICONS.find(icon => icon.id === selectedMarker?.iconId) ?? ICONS[0], [selectedMarker?.iconId]);

    return (
        <Container id='marker-editor' direction='column' theme='dark-2' divise className={styles.Window} {...remain}>

            <label className={styles.Title}>{selectedMarker?.title ? selectedMarker.title : 'Marker'}</label>

            <ContainerPart direction='row' className='actions'>
                <IconButton
                    {...getTooltipHandlers("Hide from players")}
                >
                    <Icons.Hide />
                </IconButton>
                <IconButton
                    {...getTooltipHandlers("Duplicate the marker")}
                >
                    <Icons.Duplicate />
                </IconButton>
                <IconButton
                    {...getTooltipHandlers("Save apperance as a template")}
                >
                    <Icons.Save />
                </IconButton>
                <IconButton
                    {...getTooltipHandlers("Delete the marker")}
                    onClick={ () => deleteMarker() }
                >
                    <Icons.Delete />
                </IconButton>
            </ContainerPart>

            <LabelFrame label='Apparence' titleClass={styles.SubTitle} frameClass='part display'>
                <IconPreview Icon={SelectedIcon.SVG} color={selectedMarker?.color ?? '#403636'} className='preview' />
                <div className='mods'>
                    {(activeMod === ModsStates.Icons) ?
                    <IconPicker 
                        icons={ICONS} 
                        defaultActiveValue={SelectedIcon.id}
                        PickIcon={id => updateMarker({ iconId: id })}
                        className='picker'
                    />
                    :
                    <ColorPicker
                        colors={SWATCHES} 
                        defaultActiveValue={selectedMarker?.color ?? '#403636'}
                        PickColor={color => { updateMarker({ color: color }); }}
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
                        value={selectedMarker?.title ?? ''}
                        onTextChange={newTitle => { updateMarker({ title: newTitle }, true) }}
                    />
                </LabelFrame>
                <LabelFrame label='Sous-Titre' isCollapsable>
                    <TextInputField 
                        placeholder="Entrez un sous-titre"
                        value={selectedMarker?.subtitle ?? ''}
                        onTextChange={newSubTitle => { updateMarker({ subtitle: newSubTitle }, true) }}    
                    />
                </LabelFrame>
                <LabelFrame label='Description' isCollapsable>
                    <TextAreaField
                        placeholder="Entrez une description"
                        value={selectedMarker?.description ?? ''}
                        onTextChange={newDesc => { updateMarker({ description: newDesc }, true) }}
                    />
                </LabelFrame>
            </LabelFrame>
        </Container>
    )
};