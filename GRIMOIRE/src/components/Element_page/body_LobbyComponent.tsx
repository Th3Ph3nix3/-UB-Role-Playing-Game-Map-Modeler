import Illu_map1 from '@images/Illu_map1.png';
import Map_medieval from '@images/Illu_Map_medieval.png';
import Map_futurist from '@images/Illu_Map_futurist.png';

import WorldCarousel, { type World } from '@components/Carroussel';

import { useAuth } from '@components/context/AuthContext';

import { useNavigate } from "react-router-dom";
import { useEffect } from 'react';

export const Body = function () {
    const {user} = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate("/");
        }
    }, []);

    const LastJoined: World[] = [
        { image: Illu_map1, title: 'WORLD 1', updatedAt: 'Updated 2 hours ago' },
        { image: Map_futurist, title: 'WORLD 2', updatedAt: 'Updated 10 days ago' },
        { image: Map_medieval, title: 'WORLD 3', updatedAt: 'Updated 9 months ago' },
        { image: Illu_map1, title: 'WORLD 4', updatedAt: 'Updated 1 year ago' },
    ];

    const RecentWork: World[] = [
        { image: Map_medieval, title: 'WORLD A', updatedAt: 'Updated 1 day ago' },
        { image: Map_futurist, title: 'WORLD B', updatedAt: 'Updated 3 weeks ago' },
        { image: Illu_map1, title: 'WORLD 1', updatedAt: 'Updated 2 hours ago' },
        { image: Map_futurist, title: 'WORLD 2', updatedAt: 'Updated 10 days ago' },
        { image: Map_medieval, title: 'WORLD 3', updatedAt: 'Updated 9 months ago' },
        { image: Illu_map1, title: 'WORLD 4', updatedAt: 'Updated 1 year ago' },
    ];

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
                        <a href="/WorkInProgress"><img src={Illu_map1} alt="Illustration d'une carte" /></a>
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
                {LastJoined.length > 0
                    ? <WorldCarousel worlds={LastJoined} overlayColor="rgba(255, 140, 0, 0.4)" />
                    : <p className='Section-Vide'>No worlds joined yet.</p>
                }
            </div>
        </section>
        <section className='Main-Page-Connected-Section3'>
            <h1>Your recent work</h1>
            <div>
                {RecentWork.length > 0
                    ? <WorldCarousel worlds={RecentWork} overlayColor="rgba(128, 0, 200, 0.4)" />
                    : <p className='Section-Vide'>No recent work.</p>
                }
            </div>
        </section>
    </main>
}

export default Body;