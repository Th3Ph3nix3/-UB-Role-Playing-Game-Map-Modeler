import type { World, Player } from "@components/Carroussel";

import { Popup } from '@components/Common/Pop Up/PopUp'

import PasswordInput from "@components/passwordInput";

import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { type SubmitHandler, useForm } from "react-hook-form";

import { LabelFrame } from "@components/Common/LabelFrame/LabelFrame";

import { useState } from 'react';

const formSchema = z.object({
    password: z
        .string()
        .min(12, "The password must contain at least 12 characters"),
})

type FormData = z.infer<typeof formSchema>;

import Map_medieval from '@images/Illu_Map_medieval.png';
import Map_futurist from '@images/Illu_Map_futurist.png';

const fallbackImages = [Map_medieval, Map_futurist];

const getRandomFallback = () => fallbackImages[Math.floor(Math.random() * fallbackImages.length)];

interface PopUpJoinGameProps {
    selectedWorld: World | null,
    listPlayers: Player[] | null,
    overlayColor?: string,
    open: boolean,
    onClose: () => void,
}

const PopUpJoinGame = function ({ selectedWorld, listPlayers, overlayColor, open, onClose }: PopUpJoinGameProps) {

    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const [submittedData, setSubmittedData] = useState<FormData | null>(null);
    const [error, setError] = useState<string | null>(null);

    const onSubmit: SubmitHandler<FormData> = (data) => {
        setSubmittedData(data);
        setError(null);
    };

    return <>
        <Popup isOpen={open} onClose={onClose}>
            {selectedWorld && (
                <>
                    <div className='popup-contend'>
                        <div className='Image-Cercle-Round popup-planet'>
                            <img
                                src={selectedWorld.carte}
                                alt={selectedWorld.name}
                                onError={(e) => { e.currentTarget.src = getRandomFallback(); }}
                            />
                            {overlayColor && (
                                <div style={{
                                    position: 'absolute',
                                    inset: 0,
                                    backgroundColor: selectedWorld.color ?? overlayColor,
                                    borderRadius: 'inherit',
                                    pointerEvents: 'none',
                                }} />
                            )}
                        </div>
                        <div>
                            <h2 className='popup-title'>{selectedWorld.name}</h2>
                            <div className='popup-gameInfo'>

                                <p className='popup-id'>ID : {selectedWorld.id}</p>
                                <p className='popup-date'>Last Connection : {selectedWorld.last_connection}</p>

                                <div className="Container_PlayerList">
                                    <LabelFrame label="Players who participated" isCollapsable={true} titleClass="popup-sousTitre">
                                        <div className="PlayerList">
                                            {listPlayers?.map((player, index) => (
                                                <div key={index} className="PlayerItem">
                                                    <span>{player.username}</span>
                                                    <span>{player.lastconnection}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </LabelFrame>
                                </div>

                                <div className="Container_Form-Atlas">
                                    <form onSubmit={handleSubmit(onSubmit)} className="Form-Atlas">
                                        <div className="Container_Password">
                                            <PasswordInput
                                                label="Game password"
                                                Labelregister="password"
                                                placeholder="Enter the password"
                                                required
                                                register={register}
                                                erreur={{ message: errors.password?.message, visible: !!errors.password }}
                                            />
                                        </div>

                                        <button className='Validation' type='submit'>Join This Game</button>
                                    </form>
                                    {error && <div className="error">Erreur: {error}</div>}
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </Popup>

    </>
}

export default PopUpJoinGame;