import Illu_map1 from '@images/Illu_map1.png';
import Map_medieval from '@images/Illu_Map_medieval.png';
import Map_futurist from '@images/Illu_Map_futurist.png';

import WorldCarousel from '@components/Carroussel';

import { useAuth } from '@components/context/AuthContext';

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from 'react';

import type { GameData } from '@data/Lobby/PresentationGameTypes';

export const Body = function () {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [playerGames, setPlayerGames] = useState<GameData[]>([]);
    const [mjGames, setMjGames] = useState<GameData[]>([]);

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
        fetch(`http://localhost/api/player_lists?id_player=${user?.id_user}`, requestOptions)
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
                                fetch(`http://localhost/api/maps?id_game=${game.id_game}`, requestOptions)
                                    .then(res => res.ok ? res.json() : null)
                                    .then(mapData => ({
                                        ...game,
                                        carte: mapData?.data?.items[0]?.image_url,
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

                            const asMj: GameData[] = allGamesWithCarte
                                .filter(g => g.id_mj === user.id_user)
                                .map(g => {
                                    const playerEntry = playerItems.find(p => p.id_game === g.id_game);
                                    return {
                                        id: String(g.id_game),
                                        id_mj: String(g.id_mj),
                                        carte: g.carte,
                                        name: g.game_name,
                                        password: g.password ?? "",
                                        last_connection: playerEntry?.last_connection ?? "",
                                    } satisfies GameData;
                                });

                            setMjGames(asMj);
                        });
                    })
            })
            .catch(error => console.error(error));

    }, []);

    return <main className='Contenue-Main-Page'>
        <div className='Titre-Main-Page-Connected' >
            <h1>Hello <span>{user?.nom}</span>,</h1>
            <h1>Nice to see you again.</h1>
        </div>
        <section className='Main-Page-Connected-Section1'>
            <h1>Which existing adventure will you be part of today ?</h1>
            <div className='Ensemble-Images'>
                <div className='Image-Cercle'>
                    <div className='Image-Cercle-Round'>
                        <a href="/Join"><img src={Illu_map1} alt="Illustration d'une carte" /></a>
                    </div>
                    <p>Join a new adventure</p>
                </div>
                <div className='Image-Cercle'>
                    <div className='Image-Cercle-Round'>
                        <a href="/WorkInProgress"><img src={Map_futurist} alt="Illustration d'une carte" /></a>
                    </div>
                    <p>Explore other realms</p>
                </div>
                <div className='Image-Cercle'>
                    <div className='Image-Cercle-Round'>
                        <a href="/Your-Collection"><img src={Map_medieval} alt="Illustation d'une carte" /></a>
                    </div>
                    <p>Create your own world</p>
                </div>
            </div>
        </section>
        <section className='Main-Page-Connected-Section2'>
            <h1>Last Joined world</h1>
            <div>
                {playerGames.length > 0
                    ? <WorldCarousel worlds={playerGames} overlayColor="rgba(255, 140, 0, 0.4)" />
                    : <p className='Section-Vide'>No worlds joined yet.</p>
                }
            </div>
        </section>
        <section className='Main-Page-Connected-Section3'>
            <h1>Your recent work</h1>
            <div>
                {mjGames.length > 0
                    ? <WorldCarousel worlds={mjGames} overlayColor="rgba(128, 0, 200, 0.4)" />
                    : <p className='Section-Vide'>No recent work.</p>
                }
            </div>
        </section>
    </main>
}

export default Body;