import { useState } from 'react';
import Dice from '@components/Dice';

import { ChoixOptions } from '@components/Parametres/ChoixOptions';

import { ChangerNomUtilisateur } from '@components/Parametres/ChangerNomUtilisateur';
import ModifyPasswordForm from '@components/Element_page/Form-ModifyPassword';
import { SupprimerCompte } from '@components/Parametres/SupprimerCompte';

function afficherPage(nomPage: string) {
    switch (nomPage) {
        case "boutonChangerNomUtilisateur":
            return <ChangerNomUtilisateur />;
        case "boutonChangerMdp":
            return <ModifyPasswordForm />;
        case "boutonSupprimerCompte":
            return <SupprimerCompte />;
        default:
            return <ChangerNomUtilisateur />; // page par défaut au moment de l'affichage
    }
}

const Body = function () {

    const [pageActive, setPageActive] = useState<string>("");

    function changerPage(e: React.MouseEvent<HTMLButtonElement>) {
        const id = e.currentTarget.id;
        setPageActive(id);
    }

    return <>
        <div className="Parametres">
            <ChoixOptions onClick={(e: React.MouseEvent<HTMLButtonElement>) => changerPage(e)} />

            <div className="ParametreContainer">
                {afficherPage(pageActive)}
            </div>

            <div className="rightDiceParametres">
                <Dice />
            </div>
        </div>
    </>
}

export default Body