export type GameInfo = {
  id_game: number;
  game_name : string | null;
  password: string | null;
} | null;

import { createContext, useContext, useState, type ReactNode } from "react";

type GameContextValue = {
  game: GameInfo;
  setGame: (game: GameInfo) => void;
};

const GameContext = createContext<GameContextValue | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [game, setGame] = useState<GameInfo>(null);

  return (
    <GameContext.Provider value={{ game, setGame }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return ctx;
};