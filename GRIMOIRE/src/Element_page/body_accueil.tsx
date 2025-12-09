import Dice from '../components/Dice';
import '../CSS/Body_Accueil.css';


const Body = function () {

    return <main>

        <h2 className='Titre'>Accueil</h2>
        <h3 className='Sous-Titre'>Voici l'histoire de notre univert</h3>
        <section className="HistoireAccueil">
            <p>On raconte qu’autrefois, au coeur des Royaumes Oublies, existait un livre aux pages sans fin : le Grimoire.
                Ni simple manuscrit, ni banal artefact, il conservait les souvenirs des terres explorees par des milliers d’aventuriers.</p>

            <p>Ceux qui l’ouvraient decouvraient des cites mouvantes, des provinces inconnues, des forets magiques ou maudites…
                Chaque carte semblait y prendre vie :</p>
            <p>
                <ul>
                    <li>les brumes se levaient,</li>
                    <li>les dragons se reveillaient,</li>
                    <li>et le monde se transformait sous les yeux des curieux.</li>
                </ul>
            </p>

            <p>Le Grimoire ne juge pas.</p>
            <p>Qu’il s’agisse d’un noble chevalier, d’une mage en quete de savoir ou d’un simple voyageur perdu,
                chacun peut y tracer sa propre histoire.</p>

            <p>Car le Grimoire n’est pas seulement un livre…
                C’est un passage.

                Un passage vers :
                <ul>
                    <li>des cartes interactives pensees pour les campagnes de JDR,</li>
                    <li>des lieux attendant d’etre parcourus,</li>
                    <li>des secrets sur le point d’etre reveles,</li>
                    <li>des quetes pretes a etre vecues.</li>

                </ul>
            </p>
            <p>Chaque joueur peut enrichir ses pages, imaginer de nouvelles regions, raconter ses affrontements
                et laisser une marque que d’autres decouvriront a leur tour.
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