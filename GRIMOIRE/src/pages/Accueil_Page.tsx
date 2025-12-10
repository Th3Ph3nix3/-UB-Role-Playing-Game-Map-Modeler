import '@styles/Header.css'
import '@styles/Footer.css'
import '@styles/Body_Accueil.css'

import Header from "@components/Element_page/header";
import Body from "@components/Element_page/body_accueil"
import Footer from "@components/Element_page/footer";

const Accueil = function () {
    return <>
    <Header/>
    <Body/>
    <Footer/>
    </>
}

export default Accueil;