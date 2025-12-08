import { useState, useEffect } from 'react'
import { useNavigate } from "react-router-dom";

import Logo_Grimoire from './components/Logo';
import Carets from './components/Carets';
import Dice from './components/Dice';
import './styles/Accueil.css';

function Accueil() {

  const devise = "Tous les chemins menent au JDR";

  const navigate = useNavigate();

  const accueil = "Accueil";
  const contact = "Contact";
  const seConnecter = "Se connecter";

  const [leftDiceClassName, setLeftDiceClassName] = useState("leftDice");
  const [rightDiceClassName, setRightDiceClassName] = useState("rightDice");
  const [headerClassName, setHeaderClassName] = useState("header");
  const [hasChangedPosition, setHasChangedPosition] = useState(false);

  function applyEffect() {
    if (window.scrollY > 70) {

      setHeaderClassName("headerScrolled");
      setLeftDiceClassName("leftDiceScrolled");
      setRightDiceClassName("rightDiceScrolled");

      if (!hasChangedPosition) {
        //leftDice.positionY = Math.random(); 
        //rightDice.positionY = Math.random();

        setHasChangedPosition(true);
      }

    } else {

      setHeaderClassName("header");
      setLeftDiceClassName("leftDice");
      setRightDiceClassName("rightDice");

      setHasChangedPosition(false);
    }
  }

  function navigateLobby() {
    navigate("/Lobby");
  }

  function navigateParametres() {
    navigate("/Parametres");
  }

  function navigateResetPassword() {
    navigate("/ReinitialiserMdp");
  }

  // detection du scroll
  useEffect(() => {
    window.addEventListener("scroll", applyEffect);
    return () => window.removeEventListener("scroll", applyEffect);
  }, []);

  return (
    <>
      <div className="Accueil">
        <section className="main-section">
          <header className={headerClassName} id="headerTMP">
            <div id="element_header">
              <nav id="menu">
                <div className="element_menu">
                  <ul className="menu-gauche">
                    <li><a href="#">{accueil}</a></li>
                    <li><a href="#">{contact}</a></li>
                  </ul>
                  <div className="centre">
                    <div className="Logo_Grimoire"> <a href="#"> <Logo_Grimoire /> </a> </div>
                    <p className="Devise">{devise}</p>
                    <button className="navigateResetPassword" onClick={navigateResetPassword}>
                      Go password
                    </button>
                    <button className="navigateLobby" onClick={navigateLobby}>
                      Go Lobby
                    </button>

                  </div>
                  <ul className="menu-droite">
                    <li><a className="connect" href="#">{seConnecter}</a></li>
                    <li><a onClick={navigateParametres}> <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"
                      viewBox="0 0 256 256">
                      <path
                        d="M144,157.68a68,68,0,1,0-71.9,0c-20.65,6.76-39.23,19.39-54.17,37.17a8,8,0,1,0,12.24,10.3C50.25,181.19,77.91,168,108,168s57.75,13.19,77.87,37.15a8,8,0,0,0,12.26-10.3C183.18,177.07,164.6,164.44,144,157.68ZM56,100a52,52,0,1,1,52,52A52.06,52.06,0,0,1,56,100Zm196.25,43.07-4.66-2.69a23.6,23.6,0,0,0,0-8.76l4.66-2.69a8,8,0,1,0-8-13.86l-4.67,2.7a23.92,23.92,0,0,0-7.58-4.39V108a8,8,0,0,0-16,0v5.38a23.92,23.92,0,0,0-7.58,4.39l-4.67-2.7a8,8,0,1,0-8,13.86l4.66,2.69a23.6,23.6,0,0,0,0,8.76l-4.66,2.69a8,8,0,0,0,8,13.86l4.67-2.7a23.92,23.92,0,0,0,7.58,4.39V164a8,8,0,0,0,16,0v-5.38a23.92,23.92,0,0,0,7.58-4.39l4.67,2.7a7.92,7.92,0,0,0,4,1.07,8,8,0,0,0,4-14.93ZM216,136a8,8,0,1,1,8,8A8,8,0,0,1,216,136Z">
                      </path>
                    </svg></a></li>
                  </ul>
                </div>
              </nav>
            </div>
            <div className="transition"></div>
          </header>
          <section className="body">

            <div className={leftDiceClassName}>
              <Dice />
            </div>

            <div className={rightDiceClassName}>
              <Dice />
            </div>

            <div className="ArrowContainer">
              <Carets />
            </div>

          </section>
          <section className="HistoireAccueil">
            On raconte qu’autrefois, au coeur des Royaumes Oublies, existait un livre aux pages sans fin : le Grimoire.
            Ni simple manuscrit, ni banal artefact, il conservait les souvenirs des terres explorees par des milliers d’aventuriers.

            Ceux qui l’ouvraient decouvraient des cités mouvantes, des provinces inconnues, des forets magiques ou maudites…
            Chaque carte semblait y prendre vie :

            <ul>
              <li>les brumes se levaient,</li>
              <li>les dragons se reveillaient,</li>
              <li>et le monde se transformait sous les yeux des curieux.</li>
            </ul>

            Le Grimoire ne juge pas.
            Qu’il s’agisse d’un noble chevalier, d’une mage en quete de savoir ou d’un simple voyageur perdu,
            chacun peut y tracer sa propre histoire.

            Car le Grimoire n’est pas seulement un livre…
            C’est un passage.

            Un passage vers :
            <ul>
              <li>des cartes interactives pensees pour les campagnes de JDR,</li>
              <li>des lieux attendant d’etre parcourus,</li>
              <li>des secrets sur le point d’etre reveles,</li>
              <li>des quetes prêtes a etre vecues.</li>

            </ul>
            Chaque joueur peut enrichir ses pages, imaginer de nouvelles regions, raconter ses affrontements
            et laisser une marque que d’autres decouvriront a leur tour.
          </section>
        </section>
      </div>
    </>
  )
}

export default Accueil
