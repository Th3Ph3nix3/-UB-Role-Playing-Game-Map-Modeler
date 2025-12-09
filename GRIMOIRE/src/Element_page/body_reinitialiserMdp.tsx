import Dice from '../components/Dice';
import { ChangerMdp } from '../components/ReinitialiserMdp/ChangerMdp';

const Body = function() {
    return <main>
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
    </main>
}

export default Body;