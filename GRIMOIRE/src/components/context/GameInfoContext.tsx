import { createContext, useContext, useState, type ReactNode } from 'react';
import Cookies from 'js-cookie';

interface Game {
    game_name: string;
    id_game: number;
    id_mj: number;
    log: string | null;
    password: string;
}

interface GameContextType {
    game: Game | null;
    joinGame: (gameData: Game) => void;
    leaveGame: () => void;
}

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {

    const [game, setGame] = useState<Game | null>(() => {
        const saved = Cookies.get('game_session');
        return saved ? (JSON.parse(saved) as Game) : null;
    });

    const joinGame = (gameData: Game) => {
        Cookies.set('game_session', JSON.stringify(gameData), {
            secure: true,
            sameSite: 'Strict',
        });
        setGame(gameData);
    };

    const leaveGame = () => {
        Cookies.remove('game_session');
        setGame(null);
    };

    return (
        <GameContext.Provider value={{ game, joinGame, leaveGame }}>
            {children}
        </GameContext.Provider>
    );
}

export const useGame = (): GameContextType => {
    const context = useContext(GameContext);
    if (!context) throw new Error('useGame doit être utilisé dans un GameProvider');
    return context;
};