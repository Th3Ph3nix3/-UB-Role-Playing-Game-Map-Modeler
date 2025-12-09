import { useState } from "react";

export function ChangerNomUtilisateur() {

    const [ancienNomUtilisateur, setAncienNomUtilisateur] = useState<string>("");
    const [nouveauNomUtilisateur, setNouveauNomUtilisateur] = useState<string>("");
    const [motDePasse, setMotDePasse] = useState<string>("");

    return (<>
        <div className="ChangerNomUtilisateurContainer">
            <h1>Changer le nom d'utilisateur</h1>
            <div className="AncienNomUtilisateurParametres">
                <label className="AncienNomUtilisateurLabel">Ancien nom d'utilisateur :</label>
                <input className="inputAncienNomUtilisateur" value={ancienNomUtilisateur} onChange={(e) => setAncienNomUtilisateur(e.target.value)} type="text" placeholder="Ancien nom d'utilisateur" />
            </div>
            <div className="NouveauNomUtilisateurParametres">
                <label className="NouveauNomUtilisateurLabel">Nouveau nom d'utilisateur :</label>
                <input className="inputNouveauNomUtilisateur" value={nouveauNomUtilisateur} onChange={(e) => setNouveauNomUtilisateur(e.target.value)} type="text" placeholder="Nouveau nom d'utilisateur" />
            </div>
            <div className="MotDePasseChangerNomUtilisateur">
                <label className="MDPChangerNomUtilisateurLabel">Mot de passe :</label>
                <input className="inputMDPChangerNomUtilisateur" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} type="text" placeholder="Mot de passe" />
            </div>
        </div>
    </>)
}