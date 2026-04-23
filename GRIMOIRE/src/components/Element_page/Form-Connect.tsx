import { z } from "zod";
import { type SubmitHandler, useForm } from "react-hook-form";
import { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { zodResolver } from "@hookform/resolvers/zod";

import TextField from "@components/text-field";
import PasswordInput from "@components/passwordInput";

import { useUser } from "@components/context/UserInfoContext";

const formSchema = z.object({
    AdresseMail: z
        .email("Veuillez rentrer un mail valide")
        .min(1, "Veuillez rentrer un mail valide"),
    Password: z
        .string()
        .min(12, "Le mot de passe doit contenir au moins 12 caractères"),
});

type FormData = z.infer<typeof formSchema>;

const LoginForm = function () {

    const { setUser } = useUser();

    const navigate = useNavigate();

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
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    mail: submittedData.AdresseMail,
                    password: submittedData.Password
                })
            }

            fetch('http://localhost/api/login', requestOptions)
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`Erreur HTTP: ${response.status}`);
                    }
                    return response.json();
                })
                .then(data => {
                    console.log("Succès:", data);

                    const { id_user, username } = data.data as {
                        id_user: number;
                        username: string;
                    };

                    setUser({
                        id_user: id_user,
                        pseudo: username,
                        mail: submittedData.AdresseMail,
                    });

                    setSubmittedData(null);
                    setError(null);
                    navigate('/lobby')
                })
                .catch(error => {
                    console.error("Erreur:", error);
                    setError(error.message);
                });
        }
    }, [submittedData]);

    return <>
        <form onSubmit={handleSubmit(onSubmit)}>
            <TextField
                label="Username"
                placeholder="Enter your text"
                required
                Labelregister="Username"
                register={register}
            />
            <TextField
                label="Adresse mail"
                placeholder="Rentrez votre adresse mail"
                required
                Labelregister="AdresseMail"
                register={register}
                erreur={{ message: errors.AdresseMail?.message, visible: !!errors.AdresseMail }}
            />
            <PasswordInput
                label="Mot de passe"
                placeholder="Rentrez votre mot de passe"
                required
                Labelregister="Password"
                register={register}
                erreur={{ message: errors.Password?.message, visible: !!errors.Password }}
            />
            <button className="Validation" type="submit">Se connecter</button>
        </form>

        {error && <div className="error">Erreur: {error}</div>}
    </>
}

export default LoginForm;