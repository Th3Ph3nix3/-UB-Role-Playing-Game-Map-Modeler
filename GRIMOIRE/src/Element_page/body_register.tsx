import TextField from "../components/text-field";
import PasswordInput from "../components/passwordInput";
import Dice from "../components/Dice";

import { Link } from 'react-router-dom';

const Body = function () {
    return <main>
        <h2>S'Inscrire</h2>
        <p>Les champs de caractere suivis d’une etoile (*) sont obligatoires.</p>
        <form action="">
            <TextField label="Nom d'utilisateur" placeholder="Rentrez votre nom d'utilisateur" required />
            <TextField label="Adresse Mail" placeholder="Rentrez votre Adresse Mail" required />
            <div className="Container_Password">
                <PasswordInput label="Mot de passe" placeholder="Rentrez votre mot de passe" required />
                <PasswordInput label="Confirmer mot de passe" placeholder="Rentrez votre mot de passe" required />
            </div>
            <button className="Validation" type="button">S'Inscrire</button>
        </form>
        <p>Vous n'avez déjà un compte ? Vous pouvez <Link to="/Connect">vous connecter  </Link></p>

        <div className="leftDiceInscrire">
            <Dice />
        </div>
        <div className="rightDiceInscrire">
            <Dice />
        </div>
    </main>;
}

export default Body