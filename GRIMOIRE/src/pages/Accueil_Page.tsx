import '@styles/Header.css'
import '@styles/Footer.css'
import '@styles/Body_Accueil.css'

import StarBackground from '@components/Element_page/StarBackground';
import Header from "@components/Element_page/header";
import { Body_Disconnect, Body_Connect } from "@components/Element_page/body_accueil"
import Footer from "@components/Element_page/footer";

const Accueil = function () {
    const isConnected = false;
    let type_header = 1;

    if (isConnected) { type_header = 3 }

    return <>
        <StarBackground />
        <Header type={type_header} />
        {isConnected ? <Body_Connect /> : <Body_Disconnect />}
        <Footer />
    </>
}

export default Accueil;