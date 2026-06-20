import '@styles/Body_LobbyCreate.css'

import WorldCarousel from '@components/Carroussel';

import { useAuth } from '@components/context/AuthContext';

import { useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from 'react';

import type { GameData } from '@data/Lobby/PresentationGameTypes';

import PopUpCreateGame from '@components/Common/Pop Up/PopUpCreateGame';

const randomPlanetColor = () => {
    const hue = Math.floor(Math.random() * 360);
    return `hsla(${hue}, 60%, 75%, 1)`;
};

const Body = function () {

    const { user } = useAuth();
    const navigate = useNavigate();
    const [mjGames, setMjGames] = useState<GameData[]>([]);

    const [isOpen, setIsOpen] = useState(false);

    const HandleCreateGame = () => {
        setIsOpen(true);
    }

    useEffect(() => {
        if (!user) {
            navigate("/");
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
            .then((playerListsData) => {

                const playerLists = playerListsData.data.items as {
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

                            const asMj: GameData[] = allGamesWithCarte
                                .filter(g => g.id_mj === user?.id_user)
                                .map(g => {
                                    const playerEntry = playerLists.find(p => p.id_game === g.id_game);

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

    const mjGamesWithColors = useMemo(() =>
        mjGames.map(world => ({ ...world, color: randomPlanetColor() }))
        , [mjGames]);

    return <main className='Contenue-Main-Page' >
        <div className='Titre-Main-Page-Connected'>
            <h1>Your collection</h1>
        </div>
        <section className='Main-Page-Connected-Section2'>
            <h1>Your recent work</h1>
            <div>
                {mjGames.length > 0
                    ? <WorldCarousel worlds={mjGames} overlayColor="rgba(128, 0, 200, 0.4)" />
                    : <p className='Section-Vide'>No recent work.</p>
                }
            </div>
        </section>
        <section className='Main-Page-Connected-Section2'>
            <h1>Your worlds</h1>
            <div className='Etendu-Solaire'>
                <div className='Conteneur-Soleil'>
                    <button onClick={() => HandleCreateGame()}><div className='Soleil' /></button>
                    <button onClick={() => HandleCreateGame()} className='Bouton-CreateWorld'>+ Create a world</button>
                </div>
                <div className='Planete-Couleur'>
                    {mjGames.length > 0
                        ? <WorldCarousel NbVisible={4} worlds={mjGamesWithColors} overlayColor="rgba(128, 0, 200, 1)" />
                        : <p className='Section-Vide'>No recent work.</p>
                    }
                </div>
            </div>
        </section>

        <PopUpCreateGame open={isOpen} onClose={() => setIsOpen(false)} />

    </main>
}

export default Body;