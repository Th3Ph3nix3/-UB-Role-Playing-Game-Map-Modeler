import './helpWindow.css';

import type { ComponentProps } from 'react';

import { LeftWindowStates } from '@data/Maps/MapsStates';
import { Container } from "@components/Common/Containers/Containers";
import { useOverlayContext } from '@components/Maps/MapsProvider';
import { useGame } from "@components/context/GameInfoContext";

type HelpWindowProps = ComponentProps<'div'>;

export function HelpWindow({ ...remain }: HelpWindowProps) {

    const { isView, setLeftWindowState } = useOverlayContext();
    const { game } = useGame();

    return (
        <Container direction="column" theme={isView ? "bright-2" : "dark-2"} divise {...remain}>
            <div className="help-header">
                <h2>Informations de la partie</h2>
                <button
                    className="help-close"
                    onClick={() => setLeftWindowState(LeftWindowStates.None)}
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