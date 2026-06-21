import { useState, useEffect, useRef } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import TextField from "@components/text-field.tsx";
import { Code } from "@components/code.tsx";
import { PaperPlaneTiltIcon } from "@phosphor-icons/react";

import { z } from "zod";
import { useNavigate } from "react-router-dom";

import { FieldError } from '@components/field-error';
import FieldLabel from "@components/field-label";

import { useUser } from '@components/context/UserInfoContext';

const formSchema = z.object({
    mail: z
        .email("Please enter a valid email")
        .min(1, "Please enter a valid email"),
    subject: z
        .string()
        .min(1, "Please enter a valid subject"),
    message: z
        .string()
        .min(1, "The message cannot be empty")
});

type FormData = z.infer<typeof formSchema>;

export function ContactForm() {
    const { user } = useUser();
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(formSchema), defaultValues: { mail: user? user.mail : '', subject: '', message: '' }
    });

    const [submittedData, setSubmittedData] = useState<FormData | null>(null);
    const [error, setError] = useState<string | null>(null);
    const ref = useRef<HTMLTextAreaElement>(null);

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
                    subjects: submittedData.subject,
                    message: submittedData.message
                })
            };

            fetch('http://localhost/api/contacts', requestOptions)
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`${response.status}`);
                    }
                    return response.json();
                })
                .then(data => {
                    console.log("Succès:", data);
                    // Réinitialise le formulaire après succès
                    setSubmittedData(null);
                    setError(null);
                    window.alert("Mail envoyé avec succès")

                    navigate(-1);
                })
                .catch(error => {
                    console.error("Erreur:", error);
                    setError(error.message);
                });
        }
    }, [submittedData]); // Se déclenche quand submittedData change

    return (
        <>
            <form className="contact-form" onSubmit={handleSubmit(onSubmit)}>
                <TextField
                    label="Mail address "
                    Labelregister="mail"
                    required
                    register={register}
                    placeholder="Enter your text"
                    erreur={{ message: errors.mail?.message, visible: !!errors.mail }}
                />

                <TextField
                    label="Subject "
                    Labelregister="subject"
                    required
                    register={register}
                    placeholder="Enter your text"
                    erreur={{ message: errors.subject?.message, visible: !!errors.subject }}
                />
                
                <div className="message-box">
                    <FieldLabel
                        label="Express yourself "
                        required
                    />
                    {(() => {
                        const { ref: registerMessageRef, ...messageProps } = register("message");
                        return (
                            <textarea
                                {...messageProps}
                                ref={(el) => { registerMessageRef(el); ref.current = el; }}
                                placeholder="Enter your text"
                            />
                        );
                    })()}
                    <FieldError message={errors.message?.message} visible={!!errors.message} />

                    <div className="message_button">
                        <button type="submit">
                            <PaperPlaneTiltIcon size={32} />
                            Send
                        </button>
                    </div>
                </div>
            </form>

            {error && <div className="error">Error: {error}</div>}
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
