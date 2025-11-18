import React from 'react';
import Logo from './assets/images/svg/logos/Logo.svg?react';

import './assets/styles/Style_header.css';

export function Header() {
  return (
    <header>
      <div id="element_header">
        <nav id="menu">
          <div className="element_menu">
            <ul className="menu-gauche">
              <li><a href="#">Accueil</a></li>
              <li><a href="#">Contact</a></li>
            </ul>

            <div className="centre">
              <div className="logo">
                <a href="#">
                  <Logo />
                </a>
              </div>
              <p>Tous les chemins menent aux JDR</p>
            </div>

            <ul className="menu-droite">
              <li><a className="connect" href="Connection.php">Se connecter</a></li>
              <li>
                <a href="#">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 256 256">
                    <path d="M144,157.68a68,68,..."/>
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="transition"></div>
    </header>
  );
}
