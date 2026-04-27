import '@styles/Header.css'
import '@styles/Footer.css'
import '@styles/Body_Accueil.css'

import type { HeaderType } from '@data/Header/HeaderType';

import StarBackground from '@components/Element_page/StarBackground';
import Header from "@components/Element_page/header";
import Body  from "@components/Element_page/body_accueil"
import Footer from "@components/Element_page/footer";

const Accueil = function () {
    const isConnected = false;
    let type_header: HeaderType = "LANDING";

    if (isConnected) { type_header = "WORLD" }

    return <>
        <StarBackground />
        <Header type={type_header} />
        <Body Connected={isConnected}/>
        <Footer />
    </>
}

export default Accueil;