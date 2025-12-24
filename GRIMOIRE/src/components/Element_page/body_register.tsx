import Dice from "@components/Dice";

import { Link } from 'react-router-dom';

import RegisterForm from "./Form-Register";

const Body = function () {
    return <main>
        <h2>S'Inscrire</h2>
        <p>Les champs de caractère suivis d’une étoile <span style={{color:'red'}}>*</span> sont obligatoires.</p>
        <RegisterForm/>
        <p className="NoAccount">Vous avez déjà un compte ? Vous pouvez <b><Link to="/Connect">vous connecter</Link></b></p>

        <div className="leftDiceInscrire">
            <Dice />
        </div>
        <div className="rightDiceInscrire">
            <Dice />
        </div>
    </main>;
}

export default Body