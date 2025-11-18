import React from "react";
import { Header } from "./Header";
import LeftDice from './assets/images/svg/icons/leftDiceSVG.svg?react';
import RightDice from './assets/images/svg/icons/rightDiceSVG.svg?react';

import './assets/styles/contact.css';

export default function Contact() {
  return (
    <div>
      <Header/>

      <div className="LeftDice">
        <LeftDice />
      </div>

      <div className="container">
        <h1>Contact</h1>
        <form className="contact-form" method="post" action="submit_contact.php" encType="multipart/form-data">
          <label htmlFor="email">Adresse mail / nom d'utilisateur :</label>
          <input type="email" id="email" name="email" required />

          <hr />

          <label htmlFor="subject">De quoi allez-vous parler ?</label>
          <textarea id="subject" name="subject" rows={5} required></textarea>

          <label htmlFor="message">Déchaînez-vous !</label>
          <div className="message_button">
            <textarea id="message" name="message" rows={5} required></textarea>
            <div className="button-group">
              <button type="submit">
                <img src="../Images/envoyer.svg" alt="envoyer" className="send-logo-svg" />
              </button>
              <button type="button">
                <img src="../Images/dé_20.svg" alt="dé_surprise" className="dice-logo-svg" />
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="RightDice">
        <RightDice />
      </div>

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
    </div>
  );
}
