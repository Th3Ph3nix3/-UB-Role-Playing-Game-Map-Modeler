import React, {useState, useId} from "react";
import { TextField } from "./components/text-field.tsx";
import { Code } from "./components/code.tsx";

import SendLogoSVG from './assets/images/svg/icons/envoyer.svg?react';
import DiceLogoSVG from './assets/images/svg/icons/dé_20.svg?react';

type FormData = {
    mail: string;
    subject: string;
    message: string;
};

export  function ContactForm() {
    const id = useId();

    const [formData, setFormData] = useState<FormData>({
        mail: "",
        subject: "",
        message: "",
    });

    const [submittedData, setSubmittedData] = useState<FormData | null>(null);

    const handleFieldChange = (fieldName: keyof FormData, value: string) => {
        setFormData({
            ...formData,
            [fieldName]: value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmittedData(formData);
        console.log("Données du formulaire:", formData);
    };

    return (
        <>
        <form className="contact-form" onSubmit={handleSubmit}>
            <TextField
                label="Adresse mail :"
                required
                type="email"
                value={formData.mail}
                onTextChange={(value) => handleFieldChange("mail", value)}
            />

            <hr/>

            <TextField
                label="Sujet :"
                required
                value={formData.subject}
                onTextChange={(value) => handleFieldChange("subject", value)}
            />

            <label>{"Exprimez-vous !"}</label>

            <div className="message_button">
                <textarea id="message" name="message" rows={5} required value={formData.message}
                onChange={(e) => handleFieldChange("message", e.target.value)}/>

                <div className="button-group">
                    <button type="submit">
                    <SendLogoSVG className="send-logo-svg" />
                    </button>

                    <button type="dice">
                    <DiceLogoSVG className="dice-logo-svg" />
                    </button>
                </div>
            </div>
        </form>

        {submittedData && (
            <div style={{ marginTop: '40px' }}>
                <Code label="Données du formulaire">
                    {JSON.stringify(submittedData, null, 2)}
                </Code>
            </div>
        )}

        {/*
        <form className="contact-form" method="post" action="submit_contact.php" encType="multipart/form-data">
            <label htmlFor="email">Adresse mail / nom d'utilisateur :</label>
            <input type="email" id="email" name="email" required />

            <hr/>

            <label htmlFor="subject">De quoi allez-vous parler ?</label>
            <input type="text" id="subject" name="subject" required />

            <label htmlFor="message">Exprimez-vous !</label>

            <div className="message_button">
                <textarea id="message" name="message" rows={5} required></textarea>

                <div className="button-group">
                    <button type="submit">
                    <SendLogoSVG className="send-logo-svg" />
                    </button>

                    <button type="button">
                    <DiceLogoSVG className="dice-logo-svg" />
                    </button>
                </div>
            </div>
        </form>
        */}
        </>
    );
}