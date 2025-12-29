import Dice from "@components/Dice";
import { Link } from 'react-router-dom';
import LoginForm from '@components/Element_page/Form-Connect';

const Body = function () {

    return <main>
        <h2>Se connecter</h2>
        <p>Les champs de caractere suivis d’une étoile <span style={{color: 'red'}}>*</span> sont obligatoires.</p>
        <LoginForm/>
        <p>J'ai perdu mon <Link to="/ReinitialiserMdp">mot de passe</Link></p>
        <p className="create_account_p">Vous n'avez pas encore de compte ? Vous pouvez en <b><Link to="/Register">créer en un maintenant</Link></b></p>

        <div className="leftDiceSeConnecter">
            <Dice />
        </div>
        <div className="rightDiceSeConnecter">
            <Dice />
        </div>
    </main>;
}

export default Body