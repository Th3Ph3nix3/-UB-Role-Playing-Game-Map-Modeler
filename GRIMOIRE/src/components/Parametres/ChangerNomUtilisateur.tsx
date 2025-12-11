import { z } from "zod";
import { type SubmitHandler, useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { WarningIcon } from "@phosphor-icons/react";

import { zodResolver } from "@hookform/resolvers/zod";

import TextField from "@components/text-field";
import PasswordInput from "@components/passwordInput";

import { useUserInfo } from "@components/context/UserInfoContext";

const formSchema = z.object({
    AncienPseudo: z
        .string()
        .min(1, "Veuillez rentrer un nom d'utilisateur valide"),
    NewPseudo: z
        .string()
        .min(1, "Veuillez rentrer un nom d'utilisateur valide"),
    Password: z
        .string()
        .min(12, "Le mot de passe doit contenir au moins 12 caractères"),
});

type FormData = z.infer<typeof formSchema>;

export function ChangerNomUtilisateur() {

    const userinfo = useUserInfo();

    const [submittedData, setSubmittedData] = useState<FormData | null>(null);
    const [error, setError] = useState<string | null>(null);

    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit: SubmitHandler<FormData> = (data) => {
        setSubmittedData(data);
        setError(null);
    };

    useEffect(() => {
        if (submittedData) {
            const requestOptions = {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: submittedData.NewPseudo
                })
            }

            fetch('http://localhost/api/users/' + userinfo?.id_user, requestOptions)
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
                })
                .catch(error => {
                    console.error("Erreur:", error);
                    setError(error.message);
                });
        }
    }, [submittedData]);

    return (<>
        <h1>Changer le nom d'utilisateur</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
            <TextField
                label="Ancien nom d'utilisateur"
                Labelregister="AncienPseudo"
                placeholder="Rentrez votre ancien nom d'utilisateur"
                required
                register={register}
                erreur={{ message: errors.AncienPseudo?.message, visible: !!errors.AncienPseudo }}

            />
            <TextField
                label="Nouveau nom d'utilisateur"
                Labelregister="NewPseudo"
                placeholder="Rentrez votre nouveau nom d'utilisateur"
                required
                register={register}
                erreur={{ message: errors.NewPseudo?.message, visible: !!errors.NewPseudo }}
            />
            <PasswordInput
                label="Mot de passe"
                Labelregister="Password"
                placeholder="Rentrez votre mot de passe"
                required
                register={register}
                erreur={{ message: errors.Password?.message, visible: !!errors.Password }}
            />

            <button className="Validation" type="submit">Confirmer</button>
        </form>

        <div className="LabelWarningBoutonConfirmation">
            <span className="WarningIconBoutonConfirmation">
                <WarningIcon weight="bold" size={64} fill="#403636" />
            </span>
            <b>
                Attention : cette action est irreversible
            </b>
        </div>

        {error && <div className="error">Erreur: {error}</div>}
    </>)
}