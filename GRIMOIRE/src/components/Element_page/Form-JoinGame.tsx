import { useState, useEffect } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useNavigate } from "react-router-dom";

import TextField from "@components/text-field.tsx";
import PasswordInput from "@components/passwordInput";

import { z } from "zod";

const formSchema = z.object({
    idpartie: z
        .string()
        .min(1, "Veuillez rentrer un identifiant valide"),
    password: z
        .string()
        .min(12, "Le mot de passe doit contenir au moins 12 caractères"),
})

type FormData = z.infer<typeof formSchema>;

const FormJoinGame = function () {

    const navigate = useNavigate();

    const partieRecente1 = "partie1";
    const partieRecente2 = "partie2";
    const partieRecente3 = "partie3";

    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const [submittedData, setSubmittedData] = useState<FormData | null>(null);
    const [error, setError] = useState<string | null>(null);

    const onSubmit: SubmitHandler<FormData> = (data) => {
        setSubmittedData(data);
        setError(null);
    };

    const [isOpen, setIsOpen] = useState<boolean>(false);

    function recentePartieChoisie() {
        setIsOpen(!isOpen);
    }

    useEffect(() => {
        if (submittedData) {
            const requestOptions = {
                method: 'GET', // Utilise POST au lieu de PUT
                headers: {
                    'Content-Type': 'application/json', // Ajoute le header
                }
            };
            fetch('http://localhost/api/games/' + submittedData.idpartie, requestOptions)
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`Erreur HTTP: ${response.status}`);
                    }
                    return response.json();
                })
                .then(data => {
                    if (submittedData.password == data.data.password) {
                        setSubmittedData(null);
                        setError(null);
                        navigate('/maps');
                    }
                    else {
                        throw new Error(`Le mot de passe n'est pas correcte`);
                    }
                })
                .catch(error => {
                    console.error("Erreur:", error);
                    setError(error.message);
                });
        }
    }, [submittedData]);

    return <>
        <div className="BodyRejoindrePartie">
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="TextFieldIdPartie">
                    <div className={`PartiesRecentesMenu ${isOpen ? "visible" : ""}`}>
                        <p onClick={recentePartieChoisie}>{partieRecente1}</p>
                        <p onClick={recentePartieChoisie}>{partieRecente2}</p>
                        <p onClick={recentePartieChoisie}>{partieRecente3}</p>
                    </div>
                    <div className="InputWithHistory">

                        <TextField
                            label="Identifiant de partie"
                            Labelregister="idpartie"
                            placeholder="Rentrer l'identifiant de Partie"
                            required
                            register={register}
                            erreur={{ message: errors.idpartie?.message, visible: !!errors.idpartie }}
                        />

                        <button
                            className={`PartiesRecentesButton ${isOpen ? "open" : ""}`}
                            onClick={() => setIsOpen(!isOpen)}
                            type="button"
                        >
                            Historique
                        </button>
                    </div>
                </div>



                <PasswordInput
                    label="Mot de passe de la partie"
                    Labelregister="password"
                    placeholder="Rentrez le mot de passe de la partie"
                    required
                    register={register}
                    erreur={{ message: errors.password?.message, visible: !!errors.password }}
                />

                <button className="Validation" type="submit">Rejoindre la partie</button>
            </form>

            {error && <div className="error">Erreur: {error}</div>}
        </div >
    </>
}

export default FormJoinGame;