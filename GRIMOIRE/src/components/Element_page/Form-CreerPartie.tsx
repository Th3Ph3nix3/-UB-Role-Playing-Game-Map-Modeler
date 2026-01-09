
import { useState, useEffect } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";

import TextField from "@components/text-field.tsx";
import PasswordInput from "@components/passwordInput";
import { useUser } from "@components/context/UserInfoContext";

const formSchema = z.object({
    GameName: z
        .string()
        .min(1, "Veuillez rentrer un nom de partie valide"),
    password: z
        .string()
        .min(1, "Le mot de passe doit contenir au moins 12 caractères"),
})

type FormData = z.infer<typeof formSchema>;

const FormCreerPartie = function () {

    const { user } = useUser();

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

    // Utilisation de useEffect pour envoyer la requête après la soumission
    useEffect(() => {
        if (submittedData) {
            const requestOptions = {
                method: 'POST', // Utilise POST au lieu de PUT
                headers: {
                    'Content-Type': 'application/json', // Ajoute le header
                },
                body: JSON.stringify({
                    id_mj: user?.id_user,
                    game_name: submittedData.GameName, // Attention: "subjects" selon ta DB
                    password: submittedData.password,
                    log: 'cacoucacou'
                })
            };

            fetch('http://localhost/api/games', requestOptions)
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`Erreur HTTP: ${response.status}`);
                    }
                    return response.json();
                })
                .then(data => {
                    console.log("Succès:", data);
                    // Réinitialise le formulaire après succès
                    setSubmittedData(null);
                    setError(null);

                    navigate('/Maps');
                })
                .catch(error => {
                    console.error("Erreur:", error);
                    setError(error.message);
                });
        }
    }, [submittedData]); // Se déclenche quand submittedData change

    return <>
        <div className="BodyCreerPartie">
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="InputGameName">
                    <TextField
                        label="Nom de la partie"
                        Labelregister="GameName"
                        placeholder="Rentrez le nom de votre partie"
                        required
                        register={register}
                        erreur={{ message: errors.GameName?.message, visible: !!errors.GameName }}
                    />
                </div>

                <PasswordInput
                    label="Mot de passe de la partie"
                    Labelregister="password"
                    placeholder="Rentrez le mot de passe pour votre partie"
                    required
                    register={register}
                    erreur={{ message: errors.password?.message, visible: !!errors.password }}
                />

                <button className="Validation" type="submit">Creer la partie</button>
            </form>

            {error && <div className="error">Erreur: {error}</div>}
        </div>
    </>
}

export default FormCreerPartie;