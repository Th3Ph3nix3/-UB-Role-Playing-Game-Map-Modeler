import Dice from '@components/Dice';
import FormCreerPartie from '@components/Element_page/Form-CreerPartie';
import FormJoinGame from '@components/Element_page/Form-JoinGame';


const Body = function () {
    return <div className="Lobby">
        <div className="mainContainerLobby">
            <p className="LobbyLabel">Lobby</p>
            <FormCreerPartie />
            <hr className="ligneDeSeparationLobby" />
            <div className="rejoindrePartieDiv">
                <div className="rejoindrePartieLabel">Rejoindre une partie</div>
                <FormJoinGame />
            </div>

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