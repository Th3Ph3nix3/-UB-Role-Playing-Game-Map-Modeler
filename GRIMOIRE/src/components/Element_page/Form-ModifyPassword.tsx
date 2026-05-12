import { useState, useEffect } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { WarningIcon } from "@phosphor-icons/react";

import PasswordInput from "@components/passwordInput";

import { z } from "zod";

import { useUser } from "@components/context/UserInfoContext";

interface User {
    id_user: number;
}

const formSchema = z.object({
    ancienMdp: z
        .string()
        .min(12, "The password is not the actual"),
    NewMdp: z
        .string()
        .min(12, "New password must contains at least 12 characters"),
    NewMdp2: z
        .string(),
}).refine((data) => data.NewMdp === data.NewMdp2, {
    message: "Passwords are not identicals",
    path: ["password2"], // L'erreur apparaîtra sur le champ password2
});

type FormData = z.infer<typeof formSchema>;

export default function ModifyPasswordForm() {

    // const {user} = useUser();
    // la ligne suivante est à supprimer
    const user = null as User | null;
    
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
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    password: submittedData.NewMdp
                })
            }

            fetch('http://localhost/api/users/' + user?.id_user, requestOptions)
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

    return (
        <>
            <h1>Change your password</h1>
            <form className="ensemble" onSubmit={handleSubmit(onSubmit)}>
                <div className="Container_Password">
                    <PasswordInput
                        label="Old password"
                        Labelregister="password"
                        placeholder="Enter your old password"
                        required
                        register={register}
                        erreur={{ message: errors.ancienMdp?.message, visible: !!errors.ancienMdp }}
                    />
                    <PasswordInput
                        label="New password"
                        Labelregister="password"
                        placeholder="Enter your new password"
                        required
                        register={register}
                        erreur={{ message: errors.NewMdp?.message, visible: !!errors.NewMdp }}
                    />
                    <PasswordInput
                        label="Confirm new password"
                        Labelregister="password"
                        placeholder="Enter your new password"
                        required
                        register={register}
                        erreur={{ message: errors.NewMdp2?.message, visible: !!errors.NewMdp2 }}
                    />
                </div>
                <button className="Validation" type="submit">Confirm</button>
            </form>

            <div className="LabelWarningBoutonConfirmation">
                <span className="WarningIconBoutonConfirmation">
                    <WarningIcon weight="bold" size={48} fill="#a5beca" />
                </span>
                <b>
                    Warning : this can't be undone.
                </b>
            </div>

            {error && <div className="error">Erreur: {error}</div>}
        </>
    );
}
