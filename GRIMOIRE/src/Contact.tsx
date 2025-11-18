import React from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

import LeftDiceSVG from './assets/images/svg/icons/leftDiceSVG.svg?react';
import RightDiceSVG from './assets/images/svg/icons/rightDiceSVG.svg?react';
import SendLogoSVG from './assets/images/svg/icons/envoyer.svg?react';
import DiceLogoSVG from './assets/images/svg/icons/dé_20.svg?react';

import './assets/styles/contact.css';

export default function Contact() {
  return (
    <div style={{ position: 'relative', overflowX: 'hidden', width: '100%' }}>

      <div className="LeftDice">
        <LeftDiceSVG className="dice-svg" />
      </div>

      <div className="RightDice">
        <RightDiceSVG className="dice-svg" />
      </div>

      <Header/>

      <div className="container">
        <h1>Contact</h1>
        <form className="contact-form" method="post" action="submit_contact.php" encType="multipart/form-data">
          <label htmlFor="email">Adresse mail / nom d'utilisateur :</label>
          <input type="email" id="email" name="email" required />

          <hr/>

          <label htmlFor="subject">De quoi allez-vous parler ?</label>
          <input type="text" id="subject" name="subject" required />

          <label htmlFor="message">Exprimez-vous !</label>

          <div className="message_button">
            <textarea id="message" name="message" rows={5} required></textarea>

            <div className="button-group">
              <button type="submit">
                <SendLogoSVG className="send-logo-svg" />
              </button>

              <button type="dice">
                <DiceLogoSVG className="dice-logo-svg" />
              </button>
            </div>
          </div>
        </form>
      </div>

      <Footer />
    </div>
  );
}
