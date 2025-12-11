import { z } from "zod";
import { type SubmitHandler, useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { WarningIcon } from "@phosphor-icons/react";

import { zodResolver } from "@hookform/resolvers/zod";

import TextField from "@components/text-field";
import PasswordInput from "@components/passwordInput";

const formSchema = z.object({
    Pseudo: z
        .string()
        .min(1, "Veuillez rentrer un nom d'utilisateur valide"),
    Password: z
        .string()
        .min(12, "Le mot de passe doit contenir au moins 12 caractères"),
    Password2: z
        .string()
}).refine((data) => data.Password === data.Password2, {
    message: "Les mots de passe ne sont pas identiques",
    path: ["password2"], // L'erreur apparaîtra sur le champ password2
});

type FormData = z.infer<typeof formSchema>;

export function SupprimerCompte() {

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
                method: 'DELETE', // Utilise POST au lieu de PUT
                headers: {
                    'Content-Type': 'application/json', // Ajoute le header
                },
                body: JSON.stringify({
                    username: submittedData.Pseudo,
                    password: submittedData.Password
                })
            };

            fetch('http://localhost/api/users', requestOptions)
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

    return <>
        <h1>Supprimer le comtpe</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
            <TextField
                label="Nom d'utilisateur"
                Labelregister="Pseudo"
                placeholder="Rentrez votre nom d'utilisateur"
                required
                register={register}
                erreur={{ message: errors.Pseudo?.message, visible: !!errors.Pseudo }}

            />
            <PasswordInput
                label="Mot de passe"
                Labelregister="Password"
                placeholder="Rentrez votre Mot de passe"
                required
                register={register}
                erreur={{ message: errors.Password?.message, visible: !!errors.Password }}
            />
            <PasswordInput
                label="Confirmation du mot de passe"
                Labelregister="Password2"
                placeholder="Rentrez votre mot de passe"
                required
                register={register}
                erreur={{ message: errors.Password2?.message, visible: !!errors.Password2 }}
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
    </>;
}