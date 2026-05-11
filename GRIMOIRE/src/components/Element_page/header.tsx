import '@styles/Header.css';

import type { HeaderType } from '@data/Header/HeaderType';

import { useState, useEffect, useRef } from 'react';

import { useAuth } from '@components/context/AuthContext';
import { useNavigate } from "react-router-dom";

/**
 * Hamburger — Bouton menu mobile (3 barres animées en croix à l'ouverture)
 */
const Hamburger = ({ onClick, isOpen }: { onClick: () => void, isOpen: boolean }) => {
    return (
        <div className={`hamburger ${isOpen ? 'hamburger--open' : ''}`} onClick={onClick}>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
        </div>
    );
};

const Header = function ({ type }: { type: HeaderType }) {
    const {logout} = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    // Contrôle l'ouverture/fermeture du menu mobile
    const [isOpen, setIsOpen] = useState(false);

    // Stocke la position basse du menu pour positionner le dégradé transition_header
    const [menuBottom, setMenuBottom] = useState(0);

    // Référence sur le div du menu pour mesurer sa position dans le DOM
    const menuRef = useRef<HTMLDivElement>(null);

    const toggleMenu = () => setIsOpen(prev => !prev);

    // Met à jour la position du dégradé dès que le menu s'ouvre
    useEffect(() => {
        if (isOpen && menuRef.current) {
            const rect = menuRef.current.getBoundingClientRect();
            setMenuBottom(rect.bottom);
        }
    }, [isOpen]);

    // Ferme le menu automatiquement si la fenêtre dépasse le breakpoint mobile (1024px)
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 1024) {
                setIsOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize); // Nettoyage à la destruction du composant
    }, []);

    // — Type 1 : Header page d'accueil —
    if (type === "LANDING") {
        return (
            <header>
                <div className='headband'>
                    <a href="/" className='logo'>
                        <img src="src/assets/images/svg/logos/NewLogo.svg" alt="Logo" />
                    </a>

                    {/* Menu de navigation principal */}
                    <div ref={menuRef} className={`option ${isOpen ? 'option--open' : ''}`}>
                        <a href="/WorkInProgress" className='headLink'>Explore</a>
                        <a href="/Contact" className='headLink'>Contact</a>
                        <hr />
                        <a href="/Login" className='headLink'>Log in</a>
                        <a href="/Register" className='headLinkButton'>Sign in</a>
                    </div>

                    <Hamburger onClick={toggleMenu} isOpen={isOpen} />
                </div>

                {/* Dégradé décoratif positionné juste sous le menu déroulant */}
                <div
                    className={`transition_header ${isOpen ? 'transition_header--open' : ''}`}
                    style={{ top: `${menuBottom}px` }}
                />
            </header>
        );
    }

    // — Type 2 : Header page de lobby (logo seul, sans navigation) —
    else if (type === "LOBBY") {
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

    // — Type 3 : Header page monde (navigation complète avec mondes et compte) —
    else if (type === "WORLD") {
        return (
            <header>
                <div className='headband_3'>
                    <a href="/" className='logo'>
                        <img src="src/assets/images/svg/logos/NewLogo.svg" alt="Logo" />
                    </a>

                    {/* Menu de navigation étendu */}
                    <div ref={menuRef} className={`textualLink ${isOpen ? 'textualLink--open' : ''}`}>

                        {/* Liens liés aux mondes */}
                        <div className='optionWorld'>
                            <a href="/Join" className='headLinkButton_3'>Join a world</a>
                            <a href="/Your-Collection" className='headLink_3'>Your worlds</a>
                            <a href="/WorkInProgress" className='headLink_3'>Explore other worlds</a>
                        </div>

                        {/* Liens secondaires (contact et déconnexion) */}
                        <div className='other'>
                            <a href="/Contact" className='headLink_3'>Contact</a>
                            <a href="/WorkInProgress" className='headLink_3'>Log out</a>
                            <a href="/WorkInProgress" className='headLink_3'>Contact</a>
                            <button onClick={handleLogout} className='headLink_3'>Log out</button>
                        </div>
                    </div>

                    <Hamburger onClick={toggleMenu} isOpen={isOpen} />
                </div>

                {/* Dégradé décoratif positionné juste sous le menu déroulant */}
                <div
                    className={`transition_header ${isOpen ? 'transition_header--open' : ''}`}
                    style={{ top: `${menuBottom}px` }}
                />
            </header>
        );
    }

    // — Fallback : type inconnu —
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