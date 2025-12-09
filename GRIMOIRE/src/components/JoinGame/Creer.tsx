import { useState, useRef } from 'react';

export interface Partie {
    id: string;
    mdp: string;
}

export function Creer() {

    const [partie, setPartie] = useState<Partie>({ id: "", mdp: "" });

    const idPartieTaille = 10;
    const char = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    const mdpTextareaRef = useRef<HTMLTextAreaElement>(null);

    function creerPartie() {
        const mdp = mdpTextareaRef.current?.value || "";

        let estValideMdp = true; // on part du principe que le mdp est valide

        for (let i = 0; i < mdp.length; i++) {
            if (!char.includes(mdp[i])) {
                estValideMdp = false;
                break;
            }
        }

        if (mdp === "" || !estValideMdp) {
            setPartie({
                ...partie,
                id: "",
                mdp: ""
            }) // vider pour sauvegarder de la memoire

            if (mdpTextareaRef.current) {
                mdpTextareaRef.current.value = ""; // vider la textarea
            }
            window.alert("Mot de passe invalide / non spécifié."); // message d'alerte
            return;
        }

        if (mdpTextareaRef.current) {
            mdpTextareaRef.current.value = "";
        }

        let result = '';
        for (let i = 0; i < idPartieTaille; i++) {
            result += char.charAt(Math.floor(Math.random() * char.length));
        }

        setPartie({
            ...partie,
            id: result,
            mdp: mdp
        })

        localStorage.setItem("partie", JSON.stringify({ id: result, mdp }));
    }

    return (
        <div className="creerPartieDiv">
            {(partie.id && partie.mdp) && (
                <p>ID de partie : {partie.id}<br />Mot de passe : {partie.mdp}</p>
            )}

            <div className="creerPartieLabel">Creer une partie</div>
            <div className="creerPartieSaisie">
                <textarea
                    className="CreerPartieSaisirMdpPartieTextarea"
                    placeholder="Saisir le mot de passe"
                    ref={mdpTextareaRef}
                />
                <button
                    className="CreerPartieButton"
                    onClick={creerPartie}
                >
                    Creer
                </button>
            </div>
        </div>
    );
}
