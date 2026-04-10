import Dice from '@components/Dice';
import '@styles/Body_Accueil.css';

import SvgMarker from '@components/Common/SVG/Marker.tsx';
import SvgAdd from '@components/Common/SVG/Add';
import SvgHelp from '@components/Common/SVG/Help';

import explicationMarqueur from "../../assets/images/ExplicationMarqueur.png";
import ModeLectureMarqueur from "../../assets/images/ModeLectureMarqueur.png";
import ModeCreationMarqueur from "../../assets/images/ModeCreationMarqueur.png";
import infoPartie from "../../assets/images/InfoPartie.png";

import * as Icons from '@components/Common/SVG/index.ts';

const Body = function () {

    return <main>

        {/* <h2 className='Titre'>Accueil</h2>
        <section className="DescAccueil">
            <p> Bienvenue sur Grimoire ! Sur ce site servant de support, vous pourrez devenir le meilleur rôliste de la Terre du Milieu, tout en gardant une organisation parfaite de vos parties.

                <br />
                <br />

                <h3>Comment ça fonctionne ?</h3>
                <p> Tout d'abord, vous devez créer un compte utilisateur pour pouvoir utiliser toutes les fonctionnalités offertes par le site.
                    Une fois ceci fait, vous aurez accès à la page de lobby, vous permettant ainsi de créer ou rejoindre une partie en cours.
                    Celui ayant créé la partie devant être le maître du jeu sur le plateau. </p>
                <br />
                <br />

                <h3>La carte</h3>
                <p>

                    Une fois sur la carte, vous pouvez vous déplacer librement et utiliser les boutons situés sur les côtés de l'écran.
                    Pour ajouter des marqueurs, activez le mode écriture grâce au bouton situé en haut à droite :
                    l'interface passera alors en mode sombre.

                    <br />
                    <br />

                    <div className="imageTextBlock">
                        <img src={infoPartie}
                            alt="Informations de la partie"
                            className="InfoPartieImage"
                        />
                        <div className="TextBlock">
                            En cliquant sur l'icône en point d'interrogation <span className="SvgHelpText"><SvgHelp /></span>, vous pourrez avoir accès aux informations de la partie en cours.
                            L'ID de votre partie et le mot de passe étant essentiel pour que vos joueurs rejoignent la partie.
                        </div>
                    </div>

                    <br />En mode écriture, vous pouvez créer ou modifier un marqueur (titre, description, couleur, position, icône).
                    <br />
                    <br />

                    <div className="imageTextBlock">
                        <img src={ModeCreationMarqueur}
                            alt="Mode création des marqueurs"
                            className="ModeCreationMarqueurImage"
                        />
                        <div className="TextBlock">

                            <br />En cliquant sur l'icône <span className="AddAccueilText"><SvgAdd /></span>,
                            vous pourrez créer des marqueurs <span className="MarkerAccueilText"><SvgMarker /></span> pour ensuite à l'aide de
                            votre souris les placer sur la carte.
                            Ces marqueurs peuvent représenter des points d'intérêt, des quêtes ou des personnages non-joueurs.
                        </div>
                    </div>

                    <div className="imageTextBlock">
                        <img src={explicationMarqueur}
                            alt="Explication des marqueurs"
                            className="ExplicationMarqueurImage"
                        />
                        <div className="TextBlock">
                            <br />En cliquant sur l'icône <span className="SvgCursorAccueil"><Icons.Cursor/></span> et en selectionnant un marqueur
                            existant il vous sera possible d'afficher ses informations et de changer ce dernier comme bon vous semble.
                            En tenant le click gauche enfoncer sur le marqueur dans ce mode permet de le changer de place.
                        </div>
                    </div>


                    <div className="imageTextBlock">
                        <img src={ModeLectureMarqueur}
                            alt="Mode lecture des marqueurs"
                            className="ModeLectureMarqueurImage"
                        />
                        <div className="TextBlock">
                            <br />En mode lecture, cliquer sur un marqueur affiche ses informations.
                        </div>
                    </div>
                </p>

                <br />
                <br />

                <h3>Les différentes pages du site</h3>
                <p> Les pages du site ont des noms et fonctionnalités explicites :
                    <br /> - La page "Accueil" (page actuelle) présente les fonctionnalités du site,
                    <br /> - La page "Lobby" permet de créer ou rejoindre une partie,
                    <br /> - La page "Connexion" permet de se connecter ou créer un compte utilisateur,
                    <br /> - La page "Paramètres" permet de modifier les informations de votre compte utilisateur
                    <br />
                </p>
            </p>
        </section>

        <div className="leftDiceAccueil">
            <Dice />
        </div>

        <div className="rightDiceAccueil">
            <Dice />
        </div> */}
    </main >
}

export default Body