import React from "react";
import Header from "./Element_page/header.tsx";
import Footer from "./Element_page/footer.tsx";
import { ContactForm } from "./Element_page/Form-Contact.tsx";

import LeftDiceSVG from './assets/images/svg/icons/leftDiceSVG.svg?react';
import RightDiceSVG from './assets/images/svg/icons/rightDiceSVG.svg?react';

import './CSS/Contact.css';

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
