import { useState, useEffect } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import TextField from "@components/text-field.tsx";
import PasswordInput from "@components/passwordInput";
import { Code } from "@components/code.tsx";

import { z } from "zod";

const formSchema = z.object({
    mail: z
        .email("Veuillez rentrer un mail valide")
        .min(1, "Veuillez rentrer un mail valide"),
    pseudo: z
        .string()
        .min(1, "Veuillez rentrer un pseudo valide"),
    password: z
        .string()
        .min(12, "Le mot de passe doit contenir au moins 12 caractères"),
    password2: z
        .string()
}).refine((data) => data.password === data.password2, {
    message: "Les mots de passe ne sont pas identiques",
    path: ["password2"], // L'erreur apparaîtra sur le champ password2
});

type FormData = z.infer<typeof formSchema>;

export default function RegisterForm() {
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
                    mail: submittedData.mail,
                    username: submittedData.pseudo, // Attention: "subjects" selon ta DB
                    password: submittedData.password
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
    }, [submittedData]); // Se déclenche quand submittedData change

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <TextField
                    label="Nom d'utilisateur"
                    Labelregister="pseudo"
                    placeholder="Rentrez votre nom d'utilisateur"
                    required
                    register={register}
                    erreur={{message: errors.pseudo?.message, visible: !!errors.pseudo}}
                />
                <TextField
                    label="Adresse Mail"
                    Labelregister="mail"
                    placeholder="Rentrez votre Adresse Mail"
                    required
                    register={register}
                    erreur={{message: errors.mail?.message, visible: !!errors.mail}}
                />
                <div className="Container_Password">
                    <PasswordInput
                        label="Mot de passe"
                        Labelregister="password"
                        placeholder="Rentrez votre mot de passe"
                        required
                        register={register}
                        erreur={{message: errors.password?.message, visible: !!errors.password}}
                    />
                    <PasswordInput
                        label="Confirmer mot de passe"
                        Labelregister="password2"
                        placeholder="Rentrez votre mot de passe"
                        required
                        register={register}
                        erreur={{message: errors.password2?.message, visible: !!errors.password2}}
                    />
                </div>
                <button className="Validation" type="submit">S'Inscrire</button>
            </form>

            {error && <div className="error">Erreur: {error}</div>}
            {submittedData && (
                <div style={{ marginTop: '40px' }}>
                    <Code label="Données du formulaire">
                        {JSON.stringify(submittedData, null, 2)}
                    </Code>
                </div>
            )}
        </>
    );
}
