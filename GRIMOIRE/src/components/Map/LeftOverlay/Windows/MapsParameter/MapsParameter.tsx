import './mapsParameter.css';

import type { ComponentProps } from 'react';

import type { LeftWindowStates } from '@data/Maps/MapsTypes';

import { useOverlayContext } from '@components/Map/Overlay';
import { Container } from "@components/Common/Containers/Containers";
import { useGame } from "@components/context/GameInfoContext";

type MapsInfoProps = ComponentProps<'div'> & {
    setLeftWindowState: (newState: LeftWindowStates) => void,
};

export default function MapsParameter({ setLeftWindowState, ...remain }: MapsInfoProps) {

    const { isView } = useOverlayContext();

    const { game } = useGame();

    return (
        <Container direction="column" theme={isView ? "bright-2" : "dark-2"} divise {...remain}>
            <div className="help-header">
                <h2>Informations de la partie</h2>
                <button
                    className="help-close"
                    onClick={() => setLeftWindowState('HELP')}
                >
                    ×
                </button>
            </div>
            <div className="help-content">
                <p>
                    <strong>Nom de la partie :</strong> {game?.game_name}
                </p>
                <p>
                    <strong>ID de la partie :</strong> {game?.id_game}
                </p>
                <p>
                    <strong>Mot de passe :</strong> {game?.password}
                </p>
            </div>
        </Container>
    );
}