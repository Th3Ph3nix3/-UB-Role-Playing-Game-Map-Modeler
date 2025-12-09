import { useState } from 'react';
import type { Partie } from './Creer'; // import de l'interface Partie

export function Rejoindre() {

    const partieRecente1 = "partie1";
    const partieRecente2 = "partie2";
    const partieRecente3 = "partie3";

    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [gameId, setGameId] = useState<string>("");

    function recentePartieChoisie(gameIdValue: string) {
        setGameId(gameIdValue);
        setIsOpen(!isOpen);
    }

    function envoyerNotif() {
        if (!("Notification" in window)) {
            console.log("Ce navigateur ne supporte pas les notifications.");
            return;
        }

        if (Notification.permission === "granted") {
            new Notification("Partie rejointe", {
                body: " Vous avez rejoint la partie avec succès"
            });
        }
        else if (Notification.permission !== "denied") {
            Notification.requestPermission().then(permission => {
                if (permission === "granted") {
                    new Notification("Vous avez activé les notifications.");
                }
            });
        }
    }

    function rejoindrePartie() {
        const mdpTextarea = document.querySelector<HTMLTextAreaElement>('.SaisirMdpPartieTextarea');
        const mdp = mdpTextarea?.value || "";
        const idTextarea = document.querySelector<HTMLTextAreaElement>('.SaisirIdPartieTextarea');
        const gameId = idTextarea?.value || "";

        if (gameId === "" || mdp === "") {
            window.alert("Veuillez saisir l'ID de la partie et le mot de passe.");
            return;
        }

        const saved = localStorage.getItem("partie");
        const partie: Partie | null = saved ? JSON.parse(saved) : null;

        if (partie && gameId === partie.id && mdp === partie.mdp) {
            envoyerNotif();
            return;
        }

        window.alert("ID de partie ou mot de passe incorrect.");
    }

    return (
        <div className="rejoindrePartieDiv">
            <div className="rejoindrePartieLabel">Rejoindre une partie</div>

            <div className="saisirIdPartie">
                <textarea
                    className="SaisirIdPartieTextarea"
                    value={gameId}
                    onChange={(e) => setGameId(e.target.value)}
                    placeholder="ID de partie"
                ></textarea>

                <button
                    className={`PartiesRecentesButton ${isOpen ? "open" : ""}`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? "Selectionnez" : "Historique"}
                </button>

                <div className={`PartiesRecentesMenu ${isOpen ? "visible" : ""}`}>
                    <p onClick={() => recentePartieChoisie(partieRecente1)}>{partieRecente1}</p>
                    <p onClick={() => recentePartieChoisie(partieRecente2)}>{partieRecente2}</p>
                    <p onClick={() => recentePartieChoisie(partieRecente3)}>{partieRecente3}</p>
                </div>
            </div>

            <div className="saisirMdpPartie">
                <textarea
                    className="SaisirMdpPartieTextarea"
                    placeholder="Saisir le mot de passe"
                ></textarea>

                <button
                    className="RejoindrePartieButton"
                    onClick={() => rejoindrePartie()}
                >
                    Rejoindre
                </button>
            </div>
        </div>
    );
}
