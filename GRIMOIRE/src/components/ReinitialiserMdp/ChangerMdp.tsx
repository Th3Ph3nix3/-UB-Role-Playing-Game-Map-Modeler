export function ChangerMdp(){
    return (<>
        <div className="ChangerMdpContainer">
            <h1>Reinitialiser le mot de passe</h1>
            <div className="AncienMdpReinitialiserMdp">
                <label className="AncienMdpLabel">Ancien mot de passe :</label>
                <input className="inputAncienMdp" type="password" placeholder="Ancien mot de passe" />
            </div>
            <div className="NouveauMdpReinitialiserMdp">
                <label className="NouveauMdpLabel">Nouveau mot de passe :</label>
                <input className="inputNouveauMdp" type="password" placeholder="Nouveau mot de passe" />
            </div>
            <div className="ConfirmerNouveauMdpReinitialiserMdp">
                <label className="ConfirmerNouveauMdpLabel">Confirmer le mot de passe :</label>
                <input className="inputConfirmerNouveauMdp" type="password" placeholder="Confirmer le nouveau mot de passe" />
            </div>
        </div>
    </>)
}