import Illu_map1 from '@images/Illu_map1.png';
import Map_medieval from '@images/Illu_Map_medieval.png';
import Map_futurist from '@images/Illu_Map_futurist.png';

import WorldCarousel, { type World } from '@components/Carroussel';

import FormJoinGame from '@components/Element_page/Form-JoinGame';

import { useAuth } from '@components/context/AuthContext';

import { useNavigate } from "react-router-dom";
import { useEffect } from 'react';

const Body = function () {

    const { user } = useAuth();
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
                {LastJoined.length > 0
                    ? <WorldCarousel worlds={LastJoined} />
                    : <p className='Section-Vide'>No worlds joined yet.</p>
                }
            </div>
        </section>

    </main>
}

export default Body