import '@styles/Body_LobbyCreate.css'

import Illu_map1 from '@images/Illu_map1.png';
import Map_medieval from '@images/Illu_Map_medieval.png';
import Map_futurist from '@images/Illu_Map_futurist.png';

import WorldCarousel, { type World } from '@components/Carroussel';

import { useAuth } from '@components/context/AuthContext';

import { useNavigate } from "react-router-dom";
import { useEffect, useMemo } from 'react';

const randomPlanetColor = () => {
    const hue = Math.floor(Math.random() * 360);
    return `hsla(${hue}, 60%, 75%, 1)`;
};

const Body = function () {

    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate("/");
        }
    }, []);

    const RecentWork: World[] = [
        { image: Map_medieval, title: 'WORLD A', updatedAt: 'Updated 1 day ago' },
        { image: Map_futurist, title: 'WORLD B', updatedAt: 'Updated 3 weeks ago' },
        { image: Illu_map1, title: 'WORLD C', updatedAt: 'Updated 2 hours ago' },
        { image: Map_futurist, title: 'WORLD D', updatedAt: 'Updated 10 days ago' },
        { image: Map_medieval, title: 'WORLD E', updatedAt: 'Updated 9 months ago' },
        { image: Illu_map1, title: 'WORLD F', updatedAt: 'Updated 1 year ago' },
    ];

    const RecentWorkWithColors = useMemo(() =>
        RecentWork.map(world => ({ ...world, color: randomPlanetColor() }))
        , []);

    return <main className='Contenue-Main-Page' >
        <div className='Titre-Main-Page-Connected'>
            <h1>Your collection</h1>
        </div>
        <section className='Main-Page-Connected-Section2'>
            <h1>Your recent work</h1>
            <div>
                {RecentWork.length > 0
                    ? <WorldCarousel worlds={RecentWork} overlayColor="rgba(128, 0, 200, 0.4)" />
                    : <p className='Section-Vide'>No recent work.</p>
                }
            </div>
        </section>
        <section className='Main-Page-Connected-Section2'>
            <h1>Your worlds</h1>
            <div className='Etendu-Solaire'>
                <div className='Conteneur-Soleil'>
                    <a href="/WorkInProgress"><div className='Soleil' /></a>
                    <a className='Bouton-CreateWorld' href="/WorkInProgress">+ Create a world</a>
                </div>
                <div className='Planete-Couleur'>
                    {RecentWork.length > 0
                        ? <WorldCarousel NbVisible={4} worlds={RecentWorkWithColors} overlayColor="rgba(128, 0, 200, 1)" />
                        : <p className='Section-Vide'>No recent work.</p>
                    }
                </div>
            </div>
        </section>

    </main>
}

export default Body;