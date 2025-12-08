import TextField from "../components/text-field";
import PasswordInput from "../components/passwordInput";
import Dice from "../components/Dice";

const Body = function () {
    return <main>
        <h2>Se connecter</h2>
        <p>Les champs de caractere suivis d’une etoile (*) sont obligatoires.</p>
        <form action="">
            <TextField label="Adresse mail / nom d'utilisateur" placeholder="Rentrez votre adresse mail/nom d'utilisateur" required/>
            <PasswordInput label="Mot de passe" placeholder="Rentrez votre mot de passe" required/>
            <button className="Validation" type="button">Se connecter</button>
        </form>
        <p>J'ai perdu mon <a href="#">mot de passe</a></p>
        <p>Vous n'avez pas encore un compte ? Vous pouvez en <a href="#">creer en un maintenant</a></p>

        <div className="leftDiceSeConnecter">
            <Dice />
        </div>
        <div className="rightDiceSeConnecter">
            <Dice />
        </div>
    </main>;
}

export default Body