import styles from '../windows.module.css';
import './markerEditor.css';

import type { ComponentProps } from 'react';

import type { MarkerDraftData } from '@data/Maps/Types';

import { useState } from 'react';

import { ICONS, SWATCHES } from '@data/Maps/DisplayData';

import { Container, ContainerPart } from "@components/Common/Containers/Containers";
import { LabelFrame } from '@components/Common/LabelFrame/LabelFrame.tsx';
import { TextInputField, TextAreaField } from '@components/Common/Fields/Fields.tsx';
import { IconButton } from '@components/Common/IconButton/IconButton';
import * as Icons from '@components/Common/SVG';

import { IconPreview } from './IconPreview.tsx'
import { IconPicker, ColorPicker } from './Pickers.tsx';

export type MarkerEditorProps = ComponentProps<'div'> & {
    markerDraft: MarkerDraftData,
    isEditing: boolean,
    onDraftChange(partial: Partial<MarkerDraftData>): void,
    onMarkerDelete?(): void
};

enum ModsStates {
    Icons = 'Icons',
    Colors = 'Colors',
}

export function MarkerEditor({ markerDraft, isEditing, onDraftChange, onMarkerDelete, ...remain }: MarkerEditorProps) {

    const [activeMod, setActiveMod] = useState<ModsStates>(ModsStates.Icons);

    const SelectedIcon = ICONS.find(icon => icon.id === markerDraft.iconId) ?? ICONS[0];

    return (
        <Container direction='column' theme='dark-2' divise className={styles.Window} {...remain}>

            <label className={styles.Title}>{isEditing ? 'Edition' : 'Création'}</label>

            {isEditing ? 
            <ContainerPart direction='row' className='actions'>
                <IconButton><Icons.Hide /></IconButton>
                <IconButton><Icons.Player /></IconButton>
                <IconButton><Icons.Lock /></IconButton>
                <IconButton><Icons.Duplicate /></IconButton>
                <IconButton><Icons.Save /></IconButton>
                <IconButton onClick={onMarkerDelete}><Icons.Delete /></IconButton>
            </ContainerPart>
            : null
            }

            <LabelFrame label='Apparence' titleClass={styles.SubTitle} frameClass='part display' isCollapsable>
                <IconPreview Icon={SelectedIcon.SVG} color={markerDraft.color} className='preview' />
                <div className='mods'>
                    {(activeMod === ModsStates.Icons) ?
                    <IconPicker 
                        icons={ICONS} 
                        defaultActiveValue={SelectedIcon.id}
                        PickIcon={id => onDraftChange({ iconId: id })}
                        className='picker'
                    />
                    :
                    <ColorPicker
                        colors={SWATCHES} 
                        defaultActiveValue={markerDraft.color}
                        PickColor={color => { onDraftChange({ color: color }); }}
                        className='picker'
                    />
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
            </LabelFrame>

            <LabelFrame label='Contenu' titleClass={styles.SubTitle} frameClass='part content' isCollapsable>
                <LabelFrame label='Titre'>
                    <TextInputField 
                        placeholder="Entrez un titre"
                        value={markerDraft.title ?? ''}
                        onTextChange={newTitle => {onDraftChange({ title: newTitle })}}
                    />
                </LabelFrame>
                <LabelFrame label='Sous-Titre' isCollapsable>
                    <TextInputField 
                        placeholder="Entrez un sous-titre"
                        value={markerDraft.subtitle ?? ''}
                        onTextChange={newSubTitle => {onDraftChange({ subtitle: newSubTitle })}}    
                    />
                </LabelFrame>
                <LabelFrame label='Description' isCollapsable>
                    <TextAreaField
                        placeholder="Entrez une description"
                        value={markerDraft.description ?? ''}
                        onTextChange={newDesc => {onDraftChange({ description: newDesc })}}
                    />
                </LabelFrame>
            </LabelFrame>
        </Container>
    )
}