import Body from './Element_page/body_lobby';
import Header from './Element_page/header';
import Footer from './Element_page/footer';
import './CSS/Body_Lobby.css';

export function Lobby() {

    // ne pas oublier header et footer !!

    return <>
        <Header/>
        <Body/>
        <Footer/>
    </>;
}

export default Lobby