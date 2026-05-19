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
        .email("Please enter a valid email")
        .min(1, "Please enter a valid email"),
    pseudo: z
        .string()
        .min(1, "Please enter a valid pseudo"),
    password: z
        .string()
        .min(12, "Password must contains at least 12 characters"),
    password2: z
        .string(),
    privacy: z.boolean().refine((val) => val === true, {
        message: "You must accept the privacy policy",
    }),
    terms: z.boolean().refine((val) => val === true, {
        message: "You must accept the terms of service",
    }),
}).refine((data) => data.password === data.password2, {
    message: "The passwords are not identical",
    path: ["password2"],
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
        console.log(data);
        setError(null);
    };

    //Utilisation de useEffect pour envoyer la requête après la soumission
    useEffect(() => {
        if (submittedData) {
            const requestOptions = {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    mail: submittedData.mail,
                    username: submittedData.pseudo,
                    password: submittedData.password
                })
            };

            fetch('http://localhost/api/users', requestOptions)
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`A problem has occurred`);
                    }
                    return response.json();
                })
                .then(data => {
                    console.log("Success:", data);
                    setSubmittedData(null);
                    setError(null);
                    navigate('/login');
                })
                .catch(error => {
                    console.error("Error:", error);
                    setError(error.message);
                });
        }
    }, [submittedData]);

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
                        erreur={{ message: errors.pseudo?.message, visible: !!errors.pseudo }}
                    />
                    <TextField
                        label="Mail adress"
                        Labelregister="mail"
                        placeholder="Enter your text here"
                        required
                        register={register}
                        erreur={{ message: errors.mail?.message, visible: !!errors.mail }}
                    />
                </div>

                <div className="Container_Password">
                    <PasswordInput
                        label="Password"
                        Labelregister="password"
                        placeholder="Enter your text here"
                        required
                        register={register}
                        erreur={{ message: errors.password?.message, visible: !!errors.password }}
                    />
                    <PasswordInput
                        label="Confirm your password"
                        Labelregister="password2"
                        placeholder="Enter your text here"
                        required
                        register={register}
                        erreur={{ message: errors.password2?.message, visible: !!errors.password2 }}
                    />
                </div>

                <div className="checkboxes">
                    <Checkbox
                        label="Remember me"
                        isChecked={false}
                    />
                    <div>
                        <Checkbox
                            label={<>I have read and agree with the <a href='/PrivacyPolicy'>Privacy policy</a>.</>}
                            Labelregister="privacy"
                            required
                            register={register}
                        />
                        {errors.privacy && <span className="error">{errors.privacy.message}</span>}
                    </div>
                    <div>
                        <Checkbox
                            label={<>I have read and agree with the <a href='/Terms_of_Service'>Terms of service</a> & <a href='/CommunityRules'>Community Rules</a>.</>}
                            Labelregister="terms"
                            required
                            register={register}
                        />
                        {errors.terms && <span className="error">{errors.terms.message}</span>}
                    </div>
                </div>

                <button className="Validation" type="submit">Sign up</button>
            </form>

            {error && <div className="error">Error: {error}</div>}
        </>
    );
}