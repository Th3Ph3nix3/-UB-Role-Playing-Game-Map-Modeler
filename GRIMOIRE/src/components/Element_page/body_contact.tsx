import { ContactForm } from "./Form-Contact.tsx";
import Dice from '@components/Dice.tsx';

const Body = function () {
    return <main className="Contact">
        <div style={{ position: 'relative', overflowX: 'hidden', width: '100%' }}>

            <div className="container">
                <h1>Contact</h1>
                <ContactForm />
            </div>

            <div className="leftDiceContact">
                <Dice />
            </div>

            <div className="rightDiceContact">
                <Dice />
            </div>
        </div>
    </main>
}

export default Body;