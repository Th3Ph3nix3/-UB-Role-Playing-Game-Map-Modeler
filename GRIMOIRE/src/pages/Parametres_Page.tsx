import '@styles/Body_Parametre.css';

import StarBackground from '@components/Element_page/StarBackground';
import Header from '@components/Element_page/header';
import Body from '@components/Element_page/body_Parametre';
import Footer from '@components/Element_page/footer';

export function Parametres() {

    return <>
        <StarBackground />
        <Header type={ "LOBBY" }/>
        <Body />
        <Footer />
    </>;

}