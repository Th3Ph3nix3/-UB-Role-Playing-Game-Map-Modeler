import './styles/ReinitialiserMdp.css'
import Dice from './components/Dice';
import { ChangerMdp } from './components/ReinitialiserMdp/ChangerMdp';

export function ReinitialiserMdp() {
    return (
        <div className="ReinitialiserMdp">
            <div className="champsReinitialiserMdp">
                <ChangerMdp />
            </div>
            <div className="leftDiceReinitialiserMdp">
                <Dice />
            </div>
            <div className="rightDiceReinitialiserMdp">
                <Dice />
            </div>
        </div>
    );
}