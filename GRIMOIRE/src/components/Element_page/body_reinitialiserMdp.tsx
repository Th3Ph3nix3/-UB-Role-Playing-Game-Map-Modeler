import Dice from '@components/Dice';
import ReinitialiseMdpForm from '@components/Element_page/Form-ReinitialiserMdp'

const Body = function() {
    return <main>
        <div className="ReinitialiserMdp">
            <div className="champsReinitialiserMdp">
                <ReinitialiseMdpForm />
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