import Univert from '@images/Univert.png';
import Illu_map1 from '@images/Illu_map1.png';
import Illu_map2 from '@images/Illu_map2.png';
import Map_medieval from '@images/Illu_Map_medieval.png';
import Map_futurist from '@images/Illu_Map_futurist.png';

import { Link } from 'react-router-dom';

const Body = function ({ Connected }: { Connected: Boolean }) {
    return <main className='Contenue-Main-Page'>
        <div className='Titre-Main-Page' >
            <h1>Keep your worlds within reach.</h1>
            <h1>Plan, reveal, and develop strategies as you play.</h1>
            <h1>For your party, in real time.</h1>
            <div className='Containeur-Call-To-Action'>
                <a href={Connected ? "/lobby" : "/WorkInProgress"} className='Call-To-Action'>
                    {Connected ? "Enter your worlds" : "Create your account"}
                </a>
            </div>
        </div>
        <section className='Main-Page-Section1'>
            <h1>Bring all your worlds into one place</h1>
            <div className='Texte-Ordinateur'>
                <p>Texte super émotionnel de pourquoi on a fait ce truc (et du lorem)</p>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim  veniam,
                    quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea  commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate  velit esse cillum dolore eu fugiat nulla pariatur.
                    Excepteur sint  occaecat cupidatat non proident, sunt in culpa qui officia deserunt
                    mollit anim id est laborum.
                </p>
            </div>
            <div className='Texte-telephone'>
                <p>Texte super émotionnel de pourquoi on a fait ce truc (et moins de lorem)</p>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim  veniam,
                    quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea  commodo consequat.
                </p>
            </div>
            <div className='Image-Glow-Container'>
                <img src={Univert} alt="Univert" />
            </div>
        </section>
        <section className='Main-Page-Section2'>
            <h1>Give life to your map</h1>
            <div className='Texte-Ordinateur'>
                <p>Texte super émotionnel de pourquoi on a fait ce truc (et du lorem)</p>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim  veniam,
                    quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea  commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate  velit esse cillum dolore eu fugiat nulla pariatur.
                    Excepteur sint  occaecat cupidatat non proident, sunt in culpa qui officia deserunt
                    mollit anim id est laborum.
                </p>
            </div>
            <div className='Texte-telephone'>
                <p>Texte super émotionnel de pourquoi on a fait ce truc (et moins de lorem)</p>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim  veniam,
                    quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea  commodo consequat.
                </p>
            </div>
            <div className='Image-Superposee'>
                <img src={Illu_map1} alt="Illustration d'une carte de jeu" />
                <img src={Illu_map2} alt="Illusctation d'une carte de jeu" />
            </div>
            <p className='Texte-Legend'>Exemple of a map</p>
            <div className='Texte-Ordinateur'>
                <p>Texte super émotionnel de pourquoi on a fait ce truc (et du lorem)</p>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim  veniam,
                    quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea  commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate  velit esse cillum dolore eu fugiat nulla pariatur.
                    Excepteur sint  occaecat cupidatat non proident, sunt in culpa qui officia deserunt
                    mollit anim id est laborum.
                </p>
            </div>
            <div className='Texte-telephone'>
                <p>Texte super émotionnel de pourquoi on a fait ce truc (et moins de lorem)</p>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim  veniam,
                    quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea  commodo consequat.
                </p>
            </div>
        </section>
        <section className='Main-Page-Section3'>
            <h1>Change the theme to match your universe</h1>
            <div className='Texte-Ordinateur'>
                <p>Texte super émotionnel de pourquoi on a fait ce truc (et du lorem)</p>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim  veniam,
                    quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea  commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate  velit esse cillum dolore eu fugiat nulla pariatur.
                    Excepteur sint  occaecat cupidatat non proident, sunt in culpa qui officia deserunt
                    mollit anim id est laborum.
                </p>
            </div>
            <div className='Texte-telephone'>
                <p>Texte super émotionnel de pourquoi on a fait ce truc (et moins de lorem)</p>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim  veniam,
                    quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea  commodo consequat.
                </p>
            </div>
            <div className='Image-Superposee-Inverse'>
                <img src={Map_medieval} alt="Illustration d'une carte avec le theme medieval" />
                <img src={Map_futurist} alt="Illustration d'une carte avec le theme futurist" />
            </div>
            <p className='Texte-Legend'>Theme "Medieval" and "Futurist"</p>
            <div className='Texte-Ordinateur'>
                <p>Texte super émotionnel de pourquoi on a fait ce truc (et du lorem)</p>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim  veniam,
                    quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea  commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate  velit esse cillum dolore eu fugiat nulla pariatur.
                    Excepteur sint  occaecat cupidatat non proident, sunt in culpa qui officia deserunt
                    mollit anim id est laborum.
                </p>
            </div>
            <div className='Texte-telephone'>
                <p>Texte super émotionnel de pourquoi on a fait ce truc (et moins de lorem)</p>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim  veniam,
                    quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea  commodo consequat.
                </p>
            </div>
        </section>
        <div className='Bas-De-Page'>
            <div className='Containeur-Call-To-Action'>
                <a href={Connected ? "/lobby" : "/WorkInProgress"} className='Call-To-Action'>
                    {Connected ? "Enter your worlds" : "Create your account"}
                </a>
            </div>
            {!Connected && (
                <p>or <Link className='Lien-Redirection' to="/WorkInProgress">Log in</Link></p>
            )}
        </div>
    </main >
}

export default Body;