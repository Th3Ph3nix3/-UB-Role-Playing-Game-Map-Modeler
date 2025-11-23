import React from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ContactForm } from "./Contact-Form";

import LeftDiceSVG from './assets/images/svg/icons/leftDiceSVG.svg?react';
import RightDiceSVG from './assets/images/svg/icons/rightDiceSVG.svg?react';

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
        <ContactForm />
      </div>

      <Footer />
    </div>
  );
}
