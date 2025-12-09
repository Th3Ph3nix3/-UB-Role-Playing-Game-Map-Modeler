import Dice from '../components/Dice';
import { Creer } from '../components/JoinGame/Creer';
import { Rejoindre } from '../components/JoinGame/Rejoindre';


const Body = function () {
    return <div className="Lobby">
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
}

export default Body