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
        .email("Veuillez rentrer un mail valide")
        .min(1, "Veuillez rentrer un mail valide"),
    subject: z
        .string()
        .min(1, "Veuillez rentrer un sujet valide"),
    message: z
        .string()
        .min(1, "Le message ne peut pas être vide")
});

type FormData = z.infer<typeof formSchema>;

export function ContactForm() {
    const { user } = useAuth();

    const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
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

    const [randNum, setRandNum] = useState<number>(20);

    const sleep = (ms: number) =>
        new Promise(resolve => setTimeout(resolve, ms));

    const resetFields = async () => {
        let finalValue = randNum;

        for (let i = 0; i < 20; i++) {
            finalValue = Math.floor(Math.random() * 20) + 1;
            setRandNum(finalValue);
            await sleep(50);
        }

        finalValue <= 5 && reset(); // reset tous les champs du formulaire si le nombre est inférieur ou égal à 5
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
                    subjects: submittedData.subject, // Attention: "subjects" selon ta DB
                    message: submittedData.message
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
                        <button type="submit" onClick={resetFields}>
                            <PaperPlaneTiltIcon size={32} />
                            Envoyer
                        </button>
                    </div>
                </div>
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
