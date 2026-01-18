import Dice from '@components/Dice';
import ReinitialiseMdpForm from '@components/Element_page/Form-ReinitialiserMdp'


import { Link } from 'react-router-dom';

const Body = function () {
    return <main>
        <div className="ReinitialiserMdp">
            <div className="champsReinitialiserMdp">
                <ReinitialiseMdpForm />
            </div>
            <p className='retour'>J'ai retrouvé mon mot de passe, <Link to="/Connect" className="link">retourner en arrière</Link></p>
            <div className="leftDiceReinitialiserMdp">
                <Dice />
            </div>
            <div className="rightDiceReinitialiserMdp">
                <Dice />
            </div> 
        </div>
    </main>
}

export default Body;