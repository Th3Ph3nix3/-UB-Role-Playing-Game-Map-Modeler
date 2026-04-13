import '@styles/Header.css'
import '@styles/Footer.css'
import '@styles/Body_Accueil.css'

import StarBackground from '@components/Element_page/StarBackground';
import Header from "@components/Element_page/header";
import Body from "@components/Element_page/body_accueil"
import Footer from "@components/Element_page/footer";

const Accueil = function () {
    return <>
    <StarBackground />
    <Header type={1} />
    <Body/>
    <Footer/>
    </>
}

export default Accueil;