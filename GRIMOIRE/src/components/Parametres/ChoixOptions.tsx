export function ChoixOptions(props: {
    onClick: (e: React.MouseEvent<HTMLButtonElement>) => void
}) {
    const changerNomUtilisateur = "Changer le nom d'utilisateur";
    const changerMotDePasse = "Changer le mot de passe";
    const supprimerCompte = "Supprimer le compte";

    return (<>
        <div className="ChoixOptionsContainer">
            <div className="OptionContainer">
                <div className="changerNomUtilisateurOption">
                    <button id="boutonChangerNomUtilisateur" onClick={(e) => props.onClick(e)}>
                        <p>{changerNomUtilisateur}</p>
                    </button>
                </div>
                <div className="changerMotDePasseOption">
                    <button id="boutonChangerMdp" onClick={(e) => props.onClick(e)}>
                        <p>
                            {changerMotDePasse}
                        </p>
                    </button>
                </div>
                <div className="supprimerCompteOption">
                    <button id="boutonSupprimerCompte" onClick={(e) => props.onClick(e)}>
                        <p>
                            {supprimerCompte}
                        </p>
                    </button>
                </div>
            </div>
        </div>
    </>)
}