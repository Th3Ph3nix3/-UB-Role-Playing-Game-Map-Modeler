import '@styles/Body_Lobby.css';

import Body from '@components/Element_page/body_lobby';
import Header from '@components/Element_page/header';
import Footer from '@components/Element_page/footer';

export function Lobby() {

    // ne pas oublier header et footer !!

    return <>
        <Header/>
        <Body/>
        <Footer/>
    </>;
}

export default Lobby