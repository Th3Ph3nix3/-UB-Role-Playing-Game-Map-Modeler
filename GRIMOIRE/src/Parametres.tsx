import Dice from './components/Dice';
import './styles/Parametres.css';

import { useState } from 'react';

import { ChoixOptions } from './components/Parametres/ChoixOptions';
import { BoutonConfirmation } from './components/Parametres/BoutonConfirmation';
import { ChangerNomUtilisateur } from './components/Parametres/ChangerNomUtilisateur';
import { ChangerMdp } from './components/Parametres/ChangerMdp';
import { SupprimerCompte } from './components/Parametres/SupprimerCompte';

function afficherPage(nomPage: string) {
    switch (nomPage) {
        case "boutonChangerNomUtilisateur":
            return <ChangerNomUtilisateur />;
        case "boutonChangerMdp":
            return <ChangerMdp />;
        case "boutonSupprimerCompte":
            return <SupprimerCompte />;
        default:
            return <ChangerNomUtilisateur />; // page par défaut c'est la premiere page dans l'ordre des onglets
    }
}


export function Parametres() {

    const [pageActive, setPageActive] = useState<string>("");

    function changerPage(e: React.MouseEvent<HTMLButtonElement>) {
        const id = e.currentTarget.id;
        setPageActive(id);
    }

    function appliquerChangementsNomUtilisateur() {
        // Logique pour appliquer les changements de nom d'utilisateur
    }

    function appliquerChangementsMdp() {
        // Logique pour appliquer les changements de mot de passe
    }

    function appliquerChangementsSupprimer() {
        // Logique pour supprimer le compte
    }

    function appliquerChangements() {
        switch (pageActive) {
            case "boutonChangerNomUtilisateur":
                appliquerChangementsNomUtilisateur();
                break;
            case "boutonChangerMdp":
                appliquerChangementsMdp();
                break;
            case "boutonSupprimerCompte":
                appliquerChangementsSupprimer();
                break;
            default:
                break;
        }
    };

    return (
        <div className="Parametres">
            <ChoixOptions onClick={(e: React.MouseEvent<HTMLButtonElement>) => changerPage(e)} />

            <div className="ParametreContainer">
                {afficherPage(pageActive)}

                <BoutonConfirmation
                    onClick={appliquerChangements}
                    texte="Confirmer les changements"
                />
            </div>
            
            <div className="rightDiceParametres">
                <Dice />
            </div>
        </div>
    );

}