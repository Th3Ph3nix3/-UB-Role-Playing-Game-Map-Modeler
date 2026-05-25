import { Popup } from '@components/Common/Pop Up/PopUp'

import PasswordInput from "@components/passwordInput";
import TextField from '@components/text-field';

import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { type SubmitHandler, useForm } from "react-hook-form";

import { useState } from 'react';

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