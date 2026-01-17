import Dice from '@components/Dice';
import '@styles/Body_Accueil.css';

import SvgMarker from '@components/Common/SVG/Marker.tsx';
import SvgAdd from '@components/Common/SVG/Add';

const Body = function () {

    return <main>

        <h2 className='Titre'>Accueil</h2>
        <section className="DescAccueil">
            <p>
                Bienvenue sur le site du Grimoire !
                Sur ce site servant de support, vous pourrez devenir le meilleur rôliste de la Terre du Milieu,
                tout en gardant une organisation parfaite de vos parties.

                <br />
                <br />

                <h3>Comment ça fonctionne ?</h3>
                <p>
                    Tout d'abord, vous devez créer un compte utilisateur pour pouvoir utiliser tout ce site.
                    Une fois ceci fait, vous aurez accès à la page de lobby, vous permettant ainsi de créer ou rejoindre une partie en cours.
                    Celui ayant créé la partie doit être le maître du jeu sur le plateau.
                </p>

                <br />
                <br />

                <h3>Les marqueurs <div className="MarkerAccueil"><SvgMarker /></div></h3>
                <p>
                    Une fois sur la partie, vous pourrez interagir avec l'interface de la carte (se déplacer avec le curseur, interagir avec les boutons sur les côtés de l'écran).
                    Pour passer en mode "écriture" sur la carte, vous devrez cliquer sur le switch dans l'angle supérieur droit de l'écran, ce qui fera passer l'interface en mode sombre.
                    En cliquant sur le <div className="AddAccueilText"><SvgAdd /></div> apparu nouvellement, vous pourrez ajouter des marqueurs <div className="MarkerAccueilText"><SvgMarker /></div> sur la carte, 
                    représentant ainsi des points d'intérêts, des quêtes, ou encore des personnages non-joueurs. En cliquant sur un marqueur en mode lecture, un pop-up montrant les informations du marqueur s'affichera, et en mode écriture, le pop-up d'ajout de marqueur s'affichera.
                    vous permettant d'accéder à des informations supplémentaires sur le marqueur (sa description, son titre),
                    et de le modifier (sa couleur, sa position, son icône). Il n'y a pas de limites au nombre de marqueurs ajoutés.

                    Vous pouvez également changer la carte en important la vôtre depuis votre appareil.
                </p>

                <br />
                <br />

                <h3>Les différentes pages du site</h3>
                <p>
                    Les pages du site ont des noms et fonctionnalités explicites :<br />
                    - La page "Accueil" (page actuelle) présente les fonctionnalités du site,<br />
                    - La page "Lobby" permet de créer ou rejoindre une partie,<br />
                    - La page "Connexion" permet de se connecter ou créer un compte utilisateur,<br />
                    - La page "Paramètres" permet de modifier les informations de votre compte utilisateur<br />
                </p>
            </p>
        </section>
        <div className="leftDiceAccueil">
            <Dice />
        </div>

        <div className="rightDiceAccueil">
            <Dice />
        </div>
    </main>
}

export default Body