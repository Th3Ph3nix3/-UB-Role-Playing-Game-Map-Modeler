import { useState, useEffect } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import TextField from "@components/text-field.tsx";
import * as Icons from '@components/Common/SVG/index.ts'

import { z } from "zod";

import { FieldError } from '@components/field-error';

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
    const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(formSchema), defaultValues: { mail: '', subject: '', message: '' }
    });

    const [submittedData, setSubmittedData] = useState<FormData | null>(null);
    const [error, setError] = useState<string | null>(null);

    const onSubmit: SubmitHandler<FormData> = (data) => {
        setSubmittedData(data);
        setError(null);
    };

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
                    reset();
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
                    label="Adresse mail :"
                    Labelregister="mail"
                    required
                    register={register}
                    erreur={{ message: errors.mail?.message, visible: !!errors.mail }}
                />

                <hr />

                <TextField
                    label="Sujet :"
                    Labelregister="subject"
                    required
                    register={register}
                    erreur={{ message: errors.subject?.message, visible: !!errors.subject }}
                />

                <label>Exprimez-vous ! <span style={{ color: 'red' }}> *</span></label>

                <div className="message_button">
                    <textarea
                        id="message"
                        rows={5}
                        {...register("message")}
                    />

                    <div className="button-group">
                        <button type="submit">
                            <Icons.Envoyer className="send-logo-svg" />
                        </button>

                        <button type="button" className="Dice" onClick={resetFields}>
                            <Icons.D20 className="dice-logo-svg" />
                            <p className="randNum">{randNum}</p>

                        </button>
                    </div>
                </div>

                <FieldError message={errors.message?.message} visible={!!errors.message} />
            </form>

            {error && <div className="error">Erreur: {error}</div>}
        </>
    );
}
