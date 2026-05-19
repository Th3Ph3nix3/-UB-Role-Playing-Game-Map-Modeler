import '@styles/World_Carrousel.css'

import { useState, useEffect, useRef } from 'react';

import type { GameData } from '@data/Lobby/PresentationGameTypes';

export interface World extends GameData {
    color?: string;
}

export interface Player {
    pseudo: string,
    lastconnection: string,
}

const players: Player[] = [
    { pseudo: "ShadowBlade", lastconnection: "Aujourd'hui, 14:32" },
    { pseudo: "NovaStar_X", lastconnection: "Aujourd'hui, 11:05" },
    { pseudo: "DarkKnight42", lastconnection: "Hier, 22:14" },
    { pseudo: "LunaRider", lastconnection: "Hier, 18:47" },
    { pseudo: "ZephyrPulse", lastconnection: "09/05/2026, 09:21" },
    { pseudo: "IronRaven", lastconnection: "08/05/2026, 20:03" },
    { pseudo: "VoidFalcon", lastconnection: "06/05/2026, 15:59" },
    { pseudo: "CrimsonStrike", lastconnection: "02/05/2026, 08:30" },
];

interface CarouselProps {
    worlds: World[];
    overlayColor?: string;
    WidthGap?: number;
    NbVisible?: number;
}

import Map_medieval from '@images/Illu_Map_medieval.png';
import Map_futurist from '@images/Illu_Map_futurist.png';

const fallbackImages = [Map_medieval, Map_futurist];

const getRandomFallback = () => fallbackImages[Math.floor(Math.random() * fallbackImages.length)];

import PopUpJoinGame from './Common/Pop Up/PopUpJoinGame';


const WorldCarousel = function ({ worlds, overlayColor, WidthGap, NbVisible }: CarouselProps) {
    const [startIndex, setStartIndex] = useState(0);
    const [visible, setVisible] = useState(NbVisible ?? 3);
    const containerRef = useRef<HTMLDivElement>(null);

    // ─── Calcul du nombre visible basé sur le conteneur ──────────────────────────────────────────────────────
    useEffect(() => {
        if (NbVisible !== undefined) {
            const observer = new ResizeObserver(([entry]) => {
                const width = entry.contentRect.width;
                if (width <= 400) setVisible(Math.max(1, NbVisible - 2));
                else if (width <= 800) setVisible(Math.max(1, NbVisible - 1));
                else setVisible(NbVisible);
            });

            if (containerRef.current) observer.observe(containerRef.current);
            return () => observer.disconnect();
        }

        const observer = new ResizeObserver(([entry]) => {
            const width = entry.contentRect.width;
            if (width <= 400) setVisible(1);
            else if (width <= 800) setVisible(2);
            else setVisible(3);
        });

        if (containerRef.current) observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, [NbVisible]);
    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────

    // Recentre si le startIndex dépasse la limite après resize
    useEffect(() => {
        const maxIndex = Math.max(0, worlds.length - visible);
        if (startIndex > maxIndex) setStartIndex(maxIndex);
    }, [visible, worlds.length]);

    const canPrev = startIndex > 0;
    const canNext = startIndex + visible < worlds.length;

    const prev = () => setStartIndex(i => Math.max(0, i - 1));
    const next = () => setStartIndex(i => Math.min(worlds.length - visible, i + 1));

    const gap = WidthGap ?? 0;
    const itemWidthPercent = (100 / visible) - gap;

    // ─── Gestion du swipe tactile ─────────────────────────────────────────────────────────────────────────────
    const touchStartX = useRef<number | null>(null);
    const touchEndX = useRef<number | null>(null);
    const SWIPE_THRESHOLD = 10;

    const onTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
        touchEndX.current = null;
    };

    const onTouchMove = (e: React.TouchEvent) => {
        touchEndX.current = e.touches[0].clientX;
    };

    const onTouchEnd = () => {
        if (touchStartX.current === null || touchEndX.current === null) return;
        const delta = touchStartX.current - touchEndX.current;

        if (delta > SWIPE_THRESHOLD) next();
        else if (delta < -SWIPE_THRESHOLD) prev();

        touchStartX.current = null;
        touchEndX.current = null;
    };
    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────

    // ─── Gestion de l'affichage de la pop up pour rejoindre / creer une partie ───────────────────────────────

    const [isOpen, setIsOpen] = useState(false);

    const [selectedWorld, setSelectedWorld] = useState<World | null>(null);

    const [playerGames, setPlayerGames] = useState<Player[] | null>([])

    const HandleJoinGame = (world: World) => {

        const requestOptions = {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        };

        fetch(`http://localhost.api/player_lists?id_game=${world.id}`, requestOptions)
            .then((response) => {
                if (!response.ok) throw new Error("Erreur player_lists");
                return response.json();
            })
            .then((data) => {
                const allPlayers = data.data.items as {
                    id_list: number;
                    id_game: number;
                    id_player: string;
                    last_connection: string;
                }[];

                return Promise.all(
                    allPlayers.map(player =>
                        fetch(`http://localhost/api/users/${player.id_player}`, requestOptions)
                        .then(res => res.ok ? res.json() : null)
                        .then(allPlayersInGame => {
                            
                        })

                    )
                )

            })

        setSelectedWorld(world);
        setIsOpen(true);
    };

    // ─────────────────────────────────────────────────────────────────────────────────────────────────────────

    return (<>
        <div className='Carousel-Container' ref={containerRef}>
            <button
                className={`Carousel-Arrow Carousel-Arrow-Left ${!canPrev ? 'Carousel-Arrow-Hidden' : ''}`}
                onClick={prev}
                aria-label="Précédent"
            >
                ‹
            </button>
            <div
                className='Carousel-Viewport'
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
            >
                <div
                    className='Carousel-Track'
                    style={{ transform: `translateX(-${startIndex * itemWidthPercent}%)` }}
                >
                    {worlds.map((world, i) => (
                        <div className='Carousel-Item' key={i} style={{ width: `${itemWidthPercent}%` }}>
                            <div className='Image-Cercle'>
                                <div className='Image-Cercle-Round Image-Cercle-Round-Carrousel'>
                                    <button className='button_planet' onClick={() => HandleJoinGame(world)}>
                                        <img src={world.carte} alt={world.name}
                                            onError={(e) => {
                                                e.currentTarget.src = getRandomFallback();
                                            }} />
                                    </button>
                                    {overlayColor && (
                                        <div style={{
                                            position: 'absolute',
                                            inset: 0,
                                            backgroundColor: world.color ?? overlayColor,
                                            borderRadius: 'inherit',
                                            pointerEvents: 'none',
                                        }} />
                                    )}
                                </div>
                                <p className='World-Title'>{world.name}</p>
                                <p className='World-Date'>last connection : <br />{world.last_connection}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <button
                className={`Carousel-Arrow Carousel-Arrow-Right ${!canNext ? 'Carousel-Arrow-Hidden' : ''}`}
                onClick={next}
                aria-label="Suivant"
            >
                ›
            </button>
        </div>

        <PopUpJoinGame selectedWorld={selectedWorld} listPlayers={players} overlayColor={overlayColor} open={isOpen} onClose={() => setIsOpen(false)} />

    </>
    );
};

export default WorldCarousel;