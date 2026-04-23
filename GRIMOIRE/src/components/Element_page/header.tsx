import { useState } from 'react';
import '@styles/Header.css';

// L'idée du fonctionnement du composant du header est d'avoir un seul composant qui gère différents types de header selon la page 
// où on se trouve. Le composant reçoit une props "type" qui détermine le type de header à afficher. 
// Par exemple, si type = 1, on affiche le header pour la page d'accueil, 
// si type = 2, on affiche le header pour la page de lobby, etc. 
// Cela permet d'avoir un seul composant pour gérer tous les headers de l'application et d'éviter la duplication de code.

const Hamburger = ({ onClick, isOpen }: { onClick: () => void, isOpen: boolean }) => {
    return (
        <div className={`hamburger ${isOpen ? 'hamburger--open' : ''}`} onClick={onClick}>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
        </div>
    );
};

const Header = function ({ type }: { type: number }) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(prev => !prev);

    if (type === 1) {
        return (
            <header>
                <div className='headband'>
                    <a href="/" className='logo'>
                        <img src="src/assets/images/svg/logos/NewLogo.svg" alt="Logo" />
                    </a>

                    <div className={`option ${isOpen ? 'option--open' : ''}`}>
                        <a href="/explore" className='headLink'>Explore</a>
                        <a href="/contact" className='headLink'>Contact</a>
                        <hr />
                        <a href="/login" className='headLink'>Log in</a>
                        <a href="/signup" className='headLinkButton'>Sign in</a>
                    </div>

                    <Hamburger onClick={toggleMenu} isOpen={isOpen} />
                </div>
            </header>
        );
    }

    else if (type === 2) {
        return (
            <header>
                <div className='headband'>
                    <a href="/" className='logo'>
                        <img src="src/assets/images/svg/logos/NewLogo.svg" alt="Logo" />
                    </a>
                </div>
            </header>
        );
    }

    else if (type === 3) {
        return (
            <header>
                <div className='headband_3'>
                    <a href="/" className='logo'>
                        <img src="src/assets/images/svg/logos/NewLogo.svg" alt="Logo" />
                    </a>

                    <div className={`textualLink ${isOpen ? 'textualLink--open' : ''}`}>
                        <div className='optionWorld'>
                            <a href="/signup" className='headLinkButton_3'>Join a world</a>
                            <a href="/explore" className='headLink_3'>Your worlds</a>
                            <a href="/contact" className='headLink_3'>Explore other worlds</a>
                        </div>

                        <div className='other'>
                            <a href="/contact" className='headLink_3'>Contact</a>
                            <a href="/login" className='headLink_3'>Log out</a>
                        </div>
                    </div>

                    <Hamburger onClick={toggleMenu} isOpen={isOpen} />
                </div>
            </header>
        );
    }

    else {
        return (
            <header>
                <h1 style={{ margin: '3%', textAlign: 'center', color: 'red' }}>
                    Erreur de type de Header
                </h1>
            </header>
        );
    }
};

export default Header;



// import { Link } from 'react-router-dom';

// import * as Icons from '@components/Common/SVG/index.ts';

// import { useUser } from "@components/context/UserInfoContext";

// const Header = function () {

//     const userInfo = useUser();

//     const Deconnection = function() {
//         userInfo.user = null
//     }

//     return (
//         <header>
//             <div id="element_header">
//                 <nav id="menu">
//                     <div className="element_menu">
//                         <ul className="menu-gauche">
//                             <li><Link to="/">Accueil</Link></li>
//                             <li><Link to="/lobby">Lobby</Link></li>
//                         </ul>

//                         <div className="centre">
//                             <Link to="/">
//                                 <Icons.Logo />
//                             </Link>
//                             <p>Tous les chemins mènent aux JDR</p>
//                         </div>

//                         <ul className="menu-droite">
//                             <li className="connect"><Link to="/Contact">Contact</Link></li>
//                             <li>
//                                 <ul id="menu-accordeon">
//                                     <li><a>
//                                         <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 256 256">
//                                             <path d="M144,157.68a68,68,0,1,0-71.9,0c-20.65,6.76-39.23,19.39-54.17,37.17a8,8,0,1,0,12.24,10.3C50.25,181.19,77.91,168,108,168s57.75,13.19,77.87,37.15a8,8,0,0,0,12.26-10.3C183.18,177.07,164.6,164.44,144,157.68ZM56,100a52,52,0,1,1,52,52A52.06,52.06,0,0,1,56,100Z"></path>
//                                             <path className="roue" d="M252.25,143.07l-4.66-2.69a23.6,23.6,0,0,0,0-8.76l4.66-2.69a8,8,0,1,0-8-13.86l-4.67,2.7a23.92,23.92,0,0,0-7.58-4.39V108a8,8,0,0,0-16,0v5.38a23.92,23.92,0,0,0-7.58,4.39l-4.67-2.7a8,8,0,1,0-8,13.86l4.66,2.69a23.6,23.6,0,0,0,0,8.76l-4.66,2.69a8,8,0,0,0,8,13.86l4.67-2.7a23.92,23.92,0,0,0,7.58,4.39V164a8,8,0,0,0,16,0v-5.38a23.92,23.92,0,0,0,7.58-4.39l4.67,2.7a7.92,7.92,0,0,0,4,1.07,8,8,0,0,0,4-14.93ZM216,136a8,8,0,1,1,8,8A8,8,0,0,1,216,136Z"></path>
//                                         </svg>
//                                         </a>
//                                         <ul>
//                                             {userInfo.user == null ? <li><Link to="/Connect">Se connecter</Link></li> : <li><Link to="/Connect" onClick={Deconnection}>Se déconnecter</Link></li>}
//                                             {userInfo.user != null ? <li><Link to="/Parametres">Paramètres</Link></li> : null}
//                                         </ul>
//                                     </li>
//                                 </ul>
//                             </li>
//                         </ul>
//                     </div>
//                 </nav>
//             </div>
//             <div className="transition"></div>
//         </header>
//     );
// };

// export default Header;