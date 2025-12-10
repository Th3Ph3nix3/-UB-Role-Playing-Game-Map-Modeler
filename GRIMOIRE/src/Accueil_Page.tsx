import Header from "./Element_page/header";
import Body from "./Element_page/body_accueil"
import Footer from "./Element_page/footer";
import './CSS/Header.css'
import './CSS/Footer.css'
import './CSS/Body_Accueil.css'


const Accueil = function () {
    return <>
    <Header/>
    <Body/>
    <Footer/>
    </>
}

export default Accueil;