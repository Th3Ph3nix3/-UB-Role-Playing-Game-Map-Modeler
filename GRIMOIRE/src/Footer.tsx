import React from 'react';

import './assets/styles/contact.css';

export function Footer() {
  return (
    <footer>
        <div className="footer-left">
          Grimoire © 2025
          <br />
          Par Hugo Linard, Rémi Rees, Téo Latacz et Noa Chenel
        </div>
        <div className="footer-center">
          <a href="#">Accueil</a>
          <a href="#">Se connecter</a>
          <a href="#">Contact</a>
        </div>
        <div className="footer-right">
          Sous licence CC BY-NC-ND 4.0
        </div>
    </footer>
  );
}
