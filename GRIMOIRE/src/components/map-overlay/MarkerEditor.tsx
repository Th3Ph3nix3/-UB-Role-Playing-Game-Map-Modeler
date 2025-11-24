import './markerEditor.css'

import type { MouseEvent } from 'react';

import { useRef, useState } from 'react';

import { Container, ContainerPart } from "@components/containers/Containers"
import { TextField } from "@components/field/textfield/Text-field";
import { AreaField } from '@components/field/areafield/AreaField';
import * as Icons from '@components/svg/index.ts';

type MarkerEditorProps = {
  value: {
    title: string;
    subtitle?: string;
    description?: string;
    color: string;
    iconId: string;
  };
  onChange: (partial: Partial<MarkerEditorProps['value']>) => void;
};

export function MarkerEditor({ value, onChange }: MarkerEditorProps) {

    // --- Form ---
    function colorChange(e: MouseEvent<HTMLButtonElement>) {
        onChange({ color: e.currentTarget.style.backgroundColor});
    }


    // --- Window ---
    const [activeBox, setActiveBox] = useState<string>('icons');

    const ICTButtons = useRef<HTMLDivElement | null>(null);

    function handleICTBtn(event: React.MouseEvent<HTMLButtonElement>) {
        if (ICTButtons.current) {
            const buttons = ICTButtons.current.querySelectorAll('button');
            buttons.forEach((btn) => btn.classList.remove('ICT-active'));
        }

        setActiveBox(event.currentTarget.id);
        event.currentTarget.classList.add('ICT-active');
    }

    return (
        <>
        <Container id='marker-editor' direction='column' theme='dark-2'>
            <ContainerPart direction='column' className='window-title'>
                <label>Menu édition du marqueur</label>
            </ContainerPart>
            <ContainerPart direction='column' className='icon-bundle'>
                <button>
                    <Icons.Hide /></button>
                <button>
                    <Icons.Player /></button>
                <button>
                    <Icons.Lock /></button>
                <button>
                    <Icons.Duplicate /></button>
                <button>
                    <Icons.Save /></button>
                <button>
                    <Icons.Delete /></button>
            </ContainerPart>
            <ContainerPart direction='column' className='display-edit'>
                <canvas id='marker-preview'></canvas>
                <div className='choose-ICT-btn' ref={ICTButtons}>
                    <button id='icons' className='ICT-active' onClick={handleICTBtn}>
                        <Icons.Marker /></button>
                    <button id='colors' onClick={handleICTBtn}>
                        <Icons.Palette /></button>
                    <button id='template' onClick={handleICTBtn}>
                        <Icons.Save /></button>
                </div>
                {(activeBox === 'icons') ?
                <div className="choose-box">
                    <button>
                        <Icons.Add /></button>
                    <button onClick={() => {onChange({ iconId: 'marker' })}}>
                        <Icons.Marker /></button>
                    <button onClick={() => {onChange({ iconId: 'inter' })}}>
                        <Icons.Inter /></button>
                    <button onClick={() => {onChange({ iconId: 'exclam' })}}>
                        <Icons.Exclame /></button>
                    <button onClick={() => {onChange({ iconId: 'sword' })}}>
                        <Icons.Sword /></button>
                    <button onClick={() => {onChange({ iconId: 'shield' })}}>
                        <Icons.Shield /></button>
                </div>
                : (activeBox === 'colors') ?
                <div className='choose-box'>
                    <button>
                        <Icons.Add /></button>
                    <button style={{ backgroundColor: '#ff0000' }} onClick={colorChange}></button>
                    <button style={{ backgroundColor: '#00ff00' }} onClick={colorChange}></button>
                    <button style={{ backgroundColor: '#0000ff' }} onClick={colorChange}></button>
                </div>
                :
                <div className='choose-box'>
                    <button>
                        <Icons.Add /></button>
                </div>
                }
            </ContainerPart>
            <ContainerPart direction='column' className='text-edit'>
                <TextField 
                    label='Titre du marqueur' 
                    placeholder="Entrez un titre"
                    value={value.title}
                    onTextChange={(newTitle) => {onChange({ title: newTitle})}}
                />
                <TextField 
                    label='Sous-titre du marqueur' 
                    placeholder="Entrez un sous-titre"
                    value={(value.subtitle) && value.subtitle}
                    onTextChange={(newSubTitle) => {onChange({ subtitle: newSubTitle })}}    
                />
                <AreaField 
                    label='Description du marqueur' 
                    placeholder="Entrez une description"
                    value={(value.description) && value.description}
                    onTextChange={(newDesc) => {onChange({ description: newDesc })}}
                />
            </ContainerPart>
            <ContainerPart direction='column' className='btn'>
                <button>Annuler</button>
                <button>Enregistrer</button>
            </ContainerPart>
        </Container>
        </>
    )
}