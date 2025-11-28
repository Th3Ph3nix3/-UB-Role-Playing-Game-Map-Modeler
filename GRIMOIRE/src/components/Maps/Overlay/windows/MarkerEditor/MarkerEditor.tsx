import styles from '../windows.module.css';
import './markerEditor.css';

import type { ComponentProps } from 'react';

import type { MarkerDraftData } from '@data/Maps/Types';

import { useState } from 'react';

import { ICONS, SWATCHES } from '@data/Maps/DisplayData';

import { Container, ContainerPart } from "@components/Common/Containers/Containers";
import { TextField } from '@components/Common/Fields/Fields.tsx';
import { IconButton } from '@components/Common/IconButton/IconButton';
import * as Icons from '@components/Common/SVG';

import { IconPreview } from './IconPreview.tsx'
import { IconPicker, ColorPicker } from './Pickers.tsx';

export type MarkerEditorProps = ComponentProps<'div'> & {
    markerDraft: MarkerDraftData,
    onDraftChange(partial: Partial<MarkerDraftData>): void,
    isCreateState?: boolean
};

enum ModsStates {
    Icons = 'Icons',
    Colors = 'Colors',
}

export function MarkerEditor({ markerDraft, onDraftChange, isCreateState,...remain }: MarkerEditorProps) {

    const [activeMod, setActiveMod] = useState<ModsStates>(ModsStates.Icons);

    const SelectedIcon = ICONS.find((icon) => icon.id === markerDraft.iconId)?.SVG ?? Icons.Marker;

    return (
        <Container id='marker-editor' direction='column' theme='dark-2' className={styles.Window} {...remain}>
            <ContainerPart direction='column' className={styles.Title + ' title'}>
                <label>Menu édition du marqueur</label>
            </ContainerPart>
            <ContainerPart direction='column' className='actions'>
                <IconButton><Icons.Hide /></IconButton>
                <IconButton><Icons.Player /></IconButton>
                <IconButton><Icons.Lock /></IconButton>
                <IconButton><Icons.Duplicate /></IconButton>
                <IconButton><Icons.Save /></IconButton>
                <IconButton><Icons.Delete /></IconButton>
            </ContainerPart>
            <ContainerPart direction='column' className='display'>
                <IconPreview Icon={SelectedIcon} color={markerDraft.color} className='preview' />
                <div className='mods'>
                    {(activeMod === ModsStates.Icons) ? (<>
                    <label>Icône du marqueur</label>
                    <IconPicker 
                        icons={ICONS} 
                        defaultActiveValue={ICONS[0].id}
                        PickIcon={(id) => onDraftChange({ iconId: id })}
                    />
                    </>)
                    : (activeMod === ModsStates.Colors) ? (<>
                    <label>Couleur du marqueur</label>
                    <ColorPicker 
                        colors={SWATCHES} 
                        defaultActiveValue={SWATCHES[0]} 
                        PickColor={(color) => onDraftChange({ color: color })}
                    >
                        <button>
                            <Icons.Add /></button>
                    </ColorPicker>
                    </>)
                    : null
                    }
                    <div className='modsButtons'>
                        <button 
                            className={(activeMod === ModsStates.Icons) ? 'active' : ''}
                            onClick={() => setActiveMod(ModsStates.Icons)}
                        ><Icons.Marker /></button>
                        <button
                            className={(activeMod === ModsStates.Colors) ? 'active' : ''}
                            onClick={() => setActiveMod(ModsStates.Colors)}
                        ><Icons.Palette /></button>
                    </div>
                </div>
            </ContainerPart>
            <ContainerPart direction='column' className='texts' divise>
                <TextField 
                    role='input'
                    label='Titre du marqueur' 
                    inputProps={{ placeholder: "Entrez un titre", value: markerDraft.title }}
                    onTextChange={(newTitle) => {onDraftChange({ title: newTitle})}}
                    required
                />
                
                <TextField 
                    role='input'
                    isCollapse
                    label='Sous-titre du marqueur' 
                    inputProps={{ placeholder: "Entrez un sous-titre", value: (markerDraft.subtitle) && markerDraft.subtitle }}
                    onTextChange={(newSubTitle) => {onDraftChange({ subtitle: newSubTitle })}}    
                />
                <TextField
                    role='area'
                    isCollapse
                    label='Description du marqueur' 
                    textareaProps={{ placeholder: "Entrez une description", value: (markerDraft.description) && markerDraft.description }}
                    onTextChange={(newDesc) => {onDraftChange({ description: newDesc })}}
                />
            </ContainerPart>
            {/* <ContainerPart direction='column' className={styles.Buttons + ' buttons'}>
                <button>Annuler</button>
                {(!isCreateState) &&
                <button>Enregistrer</button>
                }
            </ContainerPart> */}
        </Container>
    )
}