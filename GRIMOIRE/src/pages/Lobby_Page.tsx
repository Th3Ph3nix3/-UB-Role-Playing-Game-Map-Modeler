import '@styles/Body_Lobby.css';


import StarBackground from '@components/Element_page/StarBackground';
import Body from '@components/Element_page/body_LobbyComponent';
import Header from '@components/Element_page/header';
import Footer from '@components/Element_page/footer';

// import { useUser } from "@components/context/UserInfoContext";

// import { useNavigate } from "react-router-dom";

// import { useEffect } from 'react';

export function Lobby() {

    // const navigate = useNavigate();

    // const userInfo = useUser();

    // useEffect(() => {
    //     if (userInfo.user == null) {
    //         navigate('/Connect');
    //     }
    // }, [])

    return <>
        <StarBackground />
        <Header type={ "WORLD" } />
        <Body />
        <Footer />
    </>;
}

export default Lobby