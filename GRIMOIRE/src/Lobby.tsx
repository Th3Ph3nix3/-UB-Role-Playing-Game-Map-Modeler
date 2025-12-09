import Dice from './components/Dice';

import { Creer } from './components/JoinGame/Creer';
import { Rejoindre } from './components/JoinGame/Rejoindre';
import './styles/Lobby.css';

export function Lobby() {

    // ne pas oublier header et footer !!

    return (<>
        <div className="Lobby">

            <div className="mainContainerLobby">
                <p className="LobbyLabel">Lobby</p>
                <Creer />
                <hr className="ligneDeSeparationLobby" />
                <Rejoindre />

                <div className="leftDiceLobby">
                    <Dice />
                </div>

                <div className="rightDiceLobby">
                    <Dice />
                </div>
            </div>
        </div>
    </>);
}

export default Lobby