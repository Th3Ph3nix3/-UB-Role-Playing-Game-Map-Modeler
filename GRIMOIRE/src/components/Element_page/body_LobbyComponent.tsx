import Illu_map1 from '@images/Illu_map1.png';
import Map_medieval from '@images/Illu_Map_medieval.png';
import Map_futurist from '@images/Illu_Map_futurist.png';

export const Body = function () {
    return <main className='Contenue-Main-Page'>
        <div className='Titre-Main-Page-Connected' >
            <h1>Hello <span>User</span>,</h1>
            <h1>Nice to see you again.</h1>
        </div>
        <section className='Main-Page-Connected-Section1'>
            <h1>Which existing adventure will you be part of today ?</h1>
            <div className='Ensemble-Images'>
                <div className='Image-Cercle'>
                    <div className='Image-Cercle-Round'>
                        <a href=""><img src={Illu_map1} alt="Illustration d'une carte" /></a>
                    </div>
                    <p>Join a new adventure</p>
                </div>
                <div className='Image-Cercle'>
                    <div className='Image-Cercle-Round'>
                        <a href=""><img src={Map_futurist} alt="Illustration d'une carte" /></a>
                    </div>
                    <p>Explore other realms</p>
                </div>
                <div className='Image-Cercle'>
                    <div className='Image-Cercle-Round'>
                        <a href=""><img src={Map_medieval} alt="Illustation d'une carte" /></a>
                    </div>
                    <p>Create your own world</p>
                </div>
            </div>
        </section>
        <section className='Main-Page-Connected-Section2'>
            <h1>Last Joined world</h1>
        </section>
        <section className='Main-Page-Connected-Section3'>
            <h1>Your recent work</h1>
        </section>
    </main>
}

export default Body;