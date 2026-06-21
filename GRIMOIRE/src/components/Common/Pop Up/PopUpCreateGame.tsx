import { Popup } from '@components/Common/Pop Up/PopUp'

import PasswordInput from "@components/passwordInput";
import TextField from '@components/text-field';

import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { type SubmitHandler, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { useEffect, useState } from 'react';

import { useAuth } from '@components/context/AuthContext';
import { useGame } from '@components/context/GameInfoContext';

const formSchema = z.object({
    game_name: z
        .string()
        .min(1, "The game's name can't be empty"),
    password: z
        .string()
        .min(12, "The password must contain at least 12 characters"),
})

type FormData = z.infer<typeof formSchema>;


interface PopUpJoinGameProps {
    open: boolean,
    onClose: () => void,
}

const PopUpCreateGame = function ({ open, onClose }: PopUpJoinGameProps) {

    const { user } = useAuth();
    const { joinGame } = useGame();

    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const [submittedData, setSubmittedData] = useState<FormData | null>(null);
    const [error, setError] = useState<string | null>(null);

    const onSubmit: SubmitHandler<FormData> = (data) => {
        setSubmittedData(data);
        setError(null);
    };

    useEffect(() => {
        if (submittedData) {
            const requestOptions = {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    game_name: submittedData.game_name,
                    id_mj: user?.id_user,
                    password: submittedData.password,
                }),
            };

            fetch("http://localhost/api/games", requestOptions)
                .then((response) => {
                    if (!response.ok) throw new Error(`A problem has occurred`);
                    return response.json();
                })
                .then((data) => {
                    console.log("Succès:", data);

                    joinGame({
                        game_name: data.data.game_name,
                        id_game: data.data.id_game,
                        id_mj: data.data.id_mj,
                        log: null,
                        password: data.data.password,
                    });

                    return fetch("http://localhost/api/player_lists", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                            id_game: data.data.id_game,
                            id_player: user?.id_user,
                            last_connection: new Date().toISOString().replace('T', ' ').slice(0, 19),
                        }),
                    });
                })
                .then((response) => {
                    if (!response.ok) throw new Error(`A problem has occurred`);
                    return response.json();
                })
                .then((data) => {
                    console.log("Succès player_list:", data);
                    navigate("/Maps")
                    setSubmittedData(null);
                    setError(null);
                })
                .catch((error) => {
                    console.error("Erreur:", error);
                    setError(error.message);
                });
        }
    }, [submittedData]);

    return <>
        <Popup isOpen={open} onClose={onClose}>
            <div className='popup-contend create-game'>
                <div>
                    <h2 className='popup-title'></h2>
                    <div className='popup-gameInfo'>

                        <div className="Container_Form-Atlas">
                            <form onSubmit={handleSubmit(onSubmit)} className="Form-Atlas Form-Create-Game">
                                <TextField
                                    label="Game Name"
                                    Labelregister='game_name'
                                    placeholder='Enter the game name'
                                    required
                                    register={register}
                                    erreur={{ message: errors.game_name?.message, visible: !!errors.game_name }}
                                />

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

                                <button className='Validation' type='submit'>Create a new World</button>
                            </form>
                            {error && <div className="error">{error}</div>}
                        </div>
                    </div>
                </div>
            </div>
        </Popup>

    </>
}

export default PopUpCreateGame;