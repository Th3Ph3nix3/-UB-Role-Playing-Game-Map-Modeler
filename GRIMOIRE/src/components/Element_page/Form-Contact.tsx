import { useState, useEffect, useRef } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import TextField from "@components/text-field.tsx";
import { Code } from "@components/code.tsx";
import { PaperPlaneTiltIcon } from "@phosphor-icons/react";

import { z } from "zod";

import { FieldError } from '@components/field-error';
import FieldLabel from "@components/field-label";

import { useAuth } from '@components/context/AuthContext';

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
    const { user } = useAuth();

    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(formSchema), defaultValues: { mail: user? user.address_mail : '', subject: '', message: '' }
    });

    const [submittedData, setSubmittedData] = useState<FormData | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [paddingTop, setPaddingTop] = useState<number | null>(null);
    const ref = useRef<HTMLTextAreaElement>(null);

    const onSubmit: SubmitHandler<FormData> = (data) => {
        setSubmittedData(data);
        setError(null);
    };

    const getNowDateTime = () => {
        const d = new Date();
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        const hours = String(d.getHours()).padStart(2, "0");
        const minutes = String(d.getMinutes()).padStart(2, "0");
        const seconds = String(d.getSeconds()).padStart(2, "0");
        return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    };

    // modifications sur la textarea (placeholder)
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new ResizeObserver(() => {
            setPaddingTop(null);
        });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    // Utilisation de useEffect pour envoyer la requête après la soumission
    useEffect(() => {
        if (submittedData) {
            const requestOptions = {
                method: 'POST', // Utilise POST au lieu de PUT
                headers: {
                    'Content-Type': 'application/json', // Ajoute le header
                },
                body: JSON.stringify({
                    subjects: submittedData.subject,
                    message: submittedData.message,
                    submitted_at: getNowDateTime(),
                    username: submittedData.mail,
                })
            };

            fetch('http://localhost/api/contacts', requestOptions)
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
                    window.alert("Mail envoyé avec succès")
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
                    <textarea
                        ref={ref}
                        placeholder="Enter your text"
                        style={paddingTop === null ? { } : {}}
                        onInput={() => setPaddingTop(0)} 
                    />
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
