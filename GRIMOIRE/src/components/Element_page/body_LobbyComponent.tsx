import Dice from '@components/Dice';
import FormCreerPartie from '@components/Element_page/Form-CreerPartie';
import FormJoinGame from './Form-JoinGame';
import { useState } from 'react';

const Body = function () {
    const [isOnJoinGame, toggleIsOnJoinGame] = useState<boolean>(false); // false pour créer, true pour rejoindre

    const divCreerPartie = function () {
        return (
            <div className="CreerPartieDiv">
                <p className="CreerPartieLabel">Creer une partie</p>
                <FormCreerPartie />
                <p className="RejoindrePartieIndication">
                    Vous voulez{' '}
                    <span
                        onClick={() => toggleIsOnJoinGame(!isOnJoinGame)}
                        style={{ cursor: 'pointer' }}
                    >
                        rejoindre une partie deja creee ?
                    </span>
                </p>
            </div>
        );
    };

    const divRejoindrePartie = function () {
        return (
            <div className="RejoindrePartieDiv">
                <p className="RejoindrePartieLabel">Rejoindre une partie</p>
                <FormJoinGame />
                <p className="RejoindrePartieIndication">
                    Vous voulez{' '}
                    <span
                        onClick={() => toggleIsOnJoinGame(!isOnJoinGame)}
                        style={{ cursor: 'pointer' }}
                    >
                        creer une partie ?
                    </span>
                </p>
            </div>
        );
    };

    return (
        <div className="Lobby">
            <div className="mainContainerLobby">
                <h1 className="LobbyLabel">Lobby</h1>

                <div>{isOnJoinGame ? divRejoindrePartie() : divCreerPartie()}</div>

                <div className="leftDiceLobby">
                    <Dice />
                </div>

                <div className="rightDiceLobby">
                    <Dice />
                </div>
            </div>
        </div>
    );
};

export default Body;
