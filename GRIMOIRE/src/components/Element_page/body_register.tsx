import Dice from "@components/Dice";

import { Link } from 'react-router-dom';

import RegisterForm from "./Form-Register";

const Body = function () {
    return <main>
        <h2>S'Inscrire</h2>
        <p>Les champs de caractere suivis d’une etoile (*) sont obligatoires.</p>
        <RegisterForm/>
        <p className="NoAccount">Vous n'avez deja un compte ? Vous pouvez <Link to="/Connect">vous connecter  </Link></p>

        <div className="leftDiceInscrire">
            <Dice />
        </div>
        <div className="rightDiceInscrire">
            <Dice />
        </div>
    </main>;
}

export default Body