import { useState, useEffect } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";

import TextField from "@components/text-field.tsx";
import PasswordInput from "@components/passwordInput";
import Checkbox from "@components/checkbox";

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
                    navigate('/Connect');
                })
                .catch(error => {
                    console.error("Erreur:", error);
                    setError(error.message);
                });
        }
    }, [submittedData]); // Se déclenche quand submittedData change

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)} className="form-create-user">
                <div className="infoRegister">
                    <TextField
                        label="Username"
                        Labelregister="pseudo"
                        placeholder="Enter your text here"
                        required
                        register={register}
                        erreur={{message: errors.pseudo?.message, visible: !!errors.pseudo}}
                    />
                    <TextField
                        label="Mail adress"
                        Labelregister="mail"
                        placeholder="Enter your text here"
                        required
                        register={register}
                        erreur={{message: errors.mail?.message, visible: !!errors.mail}}
                    />
                </div>
                
                <div className="Container_Password">
                    <PasswordInput
                        label="Password"
                        Labelregister="password"
                        placeholder="Enter your text here"
                        required
                        register={register}
                        erreur={{message: errors.password?.message, visible: !!errors.password}}
                    />
                    <PasswordInput
                        label="Confirm your password"
                        Labelregister="password2"
                        placeholder="Enter your text here"
                        required
                        register={register}
                        erreur={{message: errors.password2?.message, visible: !!errors.password2}}
                    />
                </div>

                <div className="checkboxes">
                    <Checkbox
                        label="Remember me"
                        isChecked={false}
                    />
                    <Checkbox
                        label={<>I have read and agree with the <a href='/PrivacyPolicy'>Privacy policy</a>. <span>*</span></>}
                        isChecked={false}
                    />
                    <Checkbox
                        label={<>I have read and agree with the <a href='/Terms_of_Service'>Terms of service</a> & <a href='/COmmunityRules'>Community Rules</a>. <span>*</span></>}
                        isChecked={false}
                    />
                </div>

                <button className="Validation" type="submit">Sign up</button>
            </form>

            {error && <div className="error">Erreur: {error}</div>}
        </>
    );
}
