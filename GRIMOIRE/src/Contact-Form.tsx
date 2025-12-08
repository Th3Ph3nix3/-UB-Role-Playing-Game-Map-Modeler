import React, {useState, useEffect} from "react";
import { TextField } from "./components/text-field.tsx";
import { Code } from "./components/code.tsx";

import SendLogoSVG from './assets/images/svg/icons/envoyer.svg?react';
import DiceLogoSVG from './assets/images/svg/icons/dé_20.svg?react';

type FormData = {
    mail: string;
    subject: string;
    message: string;
};

export function ContactForm() {
    const [formData, setFormData] = useState<FormData>({
        mail: "",
        subject: "",
        message: "",
    });

    const [submittedData, setSubmittedData] = useState<FormData | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleFieldChange = (fieldName: keyof FormData, value: string) => {
        setFormData({
            ...formData,
            [fieldName]: value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmittedData(formData);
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
                    setFormData({ mail: "", subject: "", message: "" });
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
                    <textarea 
                        id="message" 
                        name="message" 
                        rows={5} 
                        required 
                        value={formData.message}
                        onChange={(e) => handleFieldChange("message", e.target.value)}
                    />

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
