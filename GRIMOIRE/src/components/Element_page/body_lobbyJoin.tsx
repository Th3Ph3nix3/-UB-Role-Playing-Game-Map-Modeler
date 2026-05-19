import WorldCarousel from '@components/Carroussel';

import FormJoinGame from '@components/Element_page/Form-JoinGame';

import { useAuth } from '@components/context/AuthContext';

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from 'react';

import type { GameData } from '@data/Lobby/PresentationGameTypes';

const Body = function () {

    const { user } = useAuth();
    const navigate = useNavigate();
    const [playerGames, setPlayerGames] = useState<GameData[]>([]);

    useEffect(() => {
            if (!user) {
                navigate("/");
                return;
            }
    
            const requestOptions = {
                method: "GET",
                headers: { "Content-Type": "application/json" },
            };
    
            // 1. Récupère les parties du joueur
            fetch(`http://localhost/api/player_lists?id_player=${user.id_user}`, requestOptions)
                .then((response) => {
                    if (!response.ok) throw new Error("Erreur player_lists");
                    return response.json();
                })
                .then((playerListData) => {
                    const playerItems = playerListData.data.items as {
                        id_list: number;
                        id_game: number;
                        id_player: number;
                        last_connection: string;
                    }[];
    
                    // 2. Récupère tous les games
                    return fetch("http://localhost/api/games", requestOptions)
                        .then(res => {
                            if (!res.ok) throw new Error("Erreur games");
                            return res.json();
                        })
                        .then(gamesData => {
                            const allGames = gamesData.data.items as {
                                id_game: number;
                                id_mj: number;
                                game_name: string;
                                password: string | null;
                                log: string;
                            }[];
    
                            // Récupère les cartes de tous les games en parallèle
                            return Promise.all(
                                allGames.map(game =>
                                    fetch(`http://localhost/api/maps/${game.id_game}`, requestOptions)
                                        .then(res => res.ok ? res.json() : null)
                                        .then(mapData => ({
                                            ...game,
                                            carte: mapData?.data?.image_url ?? "",
                                        }))
                                )
                            ).then(allGamesWithCarte => {
    
                                const games: GameData[] = playerItems
                                    .map(playerItem => {
                                        const game = allGamesWithCarte.find(g => g.id_game === playerItem.id_game);
                                        if (!game) return null;
                                        return {
                                            id: String(game.id_game),
                                            id_mj: String(game.id_mj),
                                            carte: game.carte,
                                            name: game.game_name,
                                            password: game.password ?? "",
                                            last_connection: playerItem.last_connection,
                                        } satisfies GameData;
                                    })
                                    .filter((g): g is GameData => g !== null);
    
                                setPlayerGames(games);
                            });
                        })
                })
                .catch(error => console.error(error));
    
        }, []);

    return <main className='Contenue-Main-Page'>
        <div className='Titre-Main-Page-Connected'>
            <h1>Join a world</h1>
        </div>
        <section className='Main-Page-Connected-Section2'>
            <h1>Enter a new world</h1>
            <FormJoinGame />
        </section>
        <section className='Main-Page-Connected-Section2'>
            <h1>Last Joined world</h1>
            <div>
                {playerGames.length > 0
                    ? <WorldCarousel worlds={playerGames} />
                    : <p className='Section-Vide'>No worlds joined yet.</p>
                }
            </div>
        </section>

    </main>
}

export default Body