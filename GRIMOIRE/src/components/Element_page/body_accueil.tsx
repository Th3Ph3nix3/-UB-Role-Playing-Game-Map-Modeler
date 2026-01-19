import Dice from '@components/Dice';
import '@styles/Body_Accueil.css';

import SvgMarker from '@components/Common/SVG/Marker.tsx';
import SvgAdd from '@components/Common/SVG/Add';
import SvgHelp from '@components/Common/SVG/Help';

import explicationMarqueur from "@images/ExplicationMarqueur.png";
import ModeLectureMarqueur from "@images/ModeLectureMarqueur.png";
import ModeCreationMarqueur from "@images/ModeCreationMarqueur.png";
import infoPartie from "@images/InfoPartie.png";
import AjoutCarte from "@images/AjoutCarte.png"

import * as Icons from '@components/Common/SVG/index.ts';

const Body = function () {

    return <main>

        <h2 className='Titre'>Accueil</h2>
        <section className="DescAccueil">
            <p> Bienvenue sur Grimoire !
                Sur ce site servant de support, vous pourrez devenir le meilleur rôliste de la Terre du Milieu, tout en gardant une organisation parfaite de vos parties.

                <br />
                <br />

                <h3>Comment ça fonctionne ?</h3>
                <p> Tout d’abord, vous devez créer un compte utilisateur pour pouvoir utiliser toutes les fonctionnalités offertes par le site.
                    Une fois cela fait, vous aurez accès à la page du lobby, vous permettant de créer ou de rejoindre une partie en cours.
                    La personne ayant créé la partie devra être le maître du jeu sur le plateau. </p>
                <br />
                <br />

                <h3>La carte</h3>
                <p>

                    Une fois sur la partie commencée, vous pouvez vous déplacer librement et utiliser les boutons situés sur les côtés de l’écran.
                    Pour ajouter des marqueurs, activez le mode écriture grâce au bouton situé en haut à droite : l’interface passera alors en mode sombre

                    <br />
                    <br />

                    <div className="imageTextBlock">
                        <img src={AjoutCarte}
                            alt="Ajout de carte"
                            className="InfoPartieImage"
                        />
                        <div className="TextBlock">
                            Une fois votre partie créée, vous devrez cliquer sur l’icône en forme de carte. <span className="SvgHelpText"><Icons.Map /></span>,
                            Vous aurez alors accès au menu présenté à gauche. <br />
                            En cliquant sur celui-ci, vous pourrez choisir la carte de votre choix, sous la forme d’une image.

                        </div>
                    </div>

                    <div className="imageTextBlock">
                        <img src={infoPartie}
                            alt="Informations de la partie"
                            className="InfoPartieImage"
                        />
                        <div className="TextBlock">
                            En cliquant sur l’icône en forme de point d’interrogation <span className="SvgHelpText"><SvgHelp /></span>,
                            vous pourrez accéder aux informations de la partie en cours. <br />
                            L’ID de votre partie et le mot de passe sont essentiels pour que vos joueurs puissent rejoindre la partie.
                        </div>
                    </div>

                    <br />

                    En mode écriture, vous pouvez créer ou modifier un marqueur (titre, description, couleur, position, icône).

                    <br />
                    <br />

                    <div className="imageTextBlock">
                        <img src={ModeCreationMarqueur}
                            alt="Mode création des marqueurs"
                            className="ModeCreationMarqueurImage"
                        />
                        <div className="TextBlock">

                            En cliquant sur l’icône Ajouter <span className="AddAccueilText"><SvgAdd /></span>,
                            vous pourrez créer des marqueurs <span className="MarkerAccueilText"><SvgMarker /></span>,
                            puis, à l’aide de votre souris, les placer sur la carte.<br />
                            Ces marqueurs peuvent représenter des points d’intérêt, des quêtes ou des personnages non-joueurs.
                        </div>
                    </div>

                    <div className="imageTextBlock">
                        <img src={explicationMarqueur}
                            alt="Explication des marqueurs"
                            className="ExplicationMarqueurImage"
                        />
                        <div className="TextBlock">
                            En cliquant sur l’icône Curseur <span className="SvgCursorAccueil"><Icons.Cursor /></span>
                            et en sélectionnant un marqueur existant, il vous sera possible d’afficher ses informations et de
                            le modifier comme bon vous semble.<br/>
                            Maintenir le clic gauche enfoncé sur un marqueur dans ce mode permet de le déplacer.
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
                <p> Les pages du site ont des noms et des fonctionnalités explicites :
                    <br /> - La page « Accueil » (page actuelle) présente les fonctionnalités du site,
                    <br /> - La page « Lobby » permet de créer ou de rejoindre une partie,
                    <br /> - La page « Connexion » permet de se connecter ou de créer un compte utilisateur,
                    <br /> - La page « Paramètres » permet de modifier les informations de votre compte utilisateur.
                    <br />
                </p>
            </p>
        </section>

        <div className="leftDiceAccueil">
            <Dice />
        </div>

        <div className="rightDiceAccueil">
            <Dice />
        </div>
    </main >
}

export default Body