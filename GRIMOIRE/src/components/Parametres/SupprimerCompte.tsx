export function SupprimerCompte(){
    return (<>
        <div id="supprimerCompte" className="SupprimerCompteContainer">
            <h1>Supprimer le compte</h1>
            <div className="NomUtilisateurSupprimerCompte">
                <label className="NomUtilisateurLabelSupprimerCompte">Nom d'utilisateur :</label>
                <input className="inputNomUtilisateurSupprimerCompte" type="text" placeholder="Saisir le nom d'utilisateur" />
            </div>
            <div className="MdpSupprimerCompte">
                <label className="MdpLabelSupprimerCompte">Mot de passe :</label>
                <input className="inputMdpSupprimerCompte" type="password" placeholder="Saisir le mot de passe" />
            </div>
            <div className="ConfirmerMdpSupprimerCompte">
                <label className="ConfirmerMdpLabelSupprimerCompte">Confirmer le mot de passe :</label>
                <input className="inputConfirmerMdpSupprimerCompte" type="password" placeholder="Confirmer le mot de passe" />
            </div>
        </div>
    </>)
}