import { useState, useEffect } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { WarningIcon } from "@phosphor-icons/react";

import PasswordInput from "@components/passwordInput";
import { Code } from "@components/code.tsx";

import { z } from "zod";

const formSchema = z.object({
    ancienMpd: z
        .string()
        .min(12, "Votre mot de passe doit contenir au moin 12 caractères"),
    NewMdp: z
        .string()
        .min(12, "Le mot de passe doit contenir au moins 12 caractères"),
    NewMdp2: z
        .string(),
}).refine((data) => data.NewMdp === data.NewMdp2, {
    message: "Les nouveaux mots de passe ne sont pas identiques",
    path: ["password2"], // L'erreur apparaîtra sur le champ password2
});

type FormData = z.infer<typeof formSchema>;

export default function ReinitialiseMdpForm() {
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const [submittedData, setSubmittedData] = useState<FormData | null>(null);
    const [error, setError] = useState<string | null>(null);

    const onSubmit: SubmitHandler<FormData> = (data) => {
        setSubmittedData(data);
        setError(null);
    };

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="Container_Password">
                    <PasswordInput
                        label="Ancien mot de passe"
                        Labelregister="pseudo"
                        placeholder="Rentrez votre ancien mot de passe"
                        required
                        register={register}
                        erreur={{ message: errors.ancienMpd?.message, visible: !!errors.ancienMpd }}
                    />
                    <PasswordInput
                        label="Nouveau mot de passe"
                        Labelregister="mail"
                        placeholder="Rentrez votre nouveau mot de passe"
                        required
                        register={register}
                        erreur={{ message: errors.NewMdp?.message, visible: !!errors.NewMdp }}
                    />
                    <PasswordInput
                        label="Confirmation du nouveau mot de passe"
                        Labelregister="password"
                        placeholder="Veulliez confirmer le nouveau mot de passe"
                        required
                        register={register}
                        erreur={{ message: errors.NewMdp2?.message, visible: !!errors.NewMdp2 }}
                    />
                </div>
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
