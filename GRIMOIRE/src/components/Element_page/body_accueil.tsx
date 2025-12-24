import Dice from '@components/Dice';
import '@styles/Body_Accueil.css';

const Body = function () {

    return <main>

        <h2 className='Titre'>Accueil</h2>
        <h3 className='Sous-Titre'>Voici l'histoire de notre univers</h3>
        <section className="HistoireAccueil">
            <p>On raconte qu’autrefois, au coeur des Royaumes Oubliés, existait un livre aux pages sans fin : le Grimoire.
                Ni simple manuscrit, ni banal artefact, il conservait les souvenirs des terres explorées par des milliers d’aventuriers.</p>

            <p>Ceux qui l’ouvraient découvraient des cités mouvantes, des provinces inconnues, des forêts magiques ou maudites…
                Chaque carte semblait y prendre vie :</p>
            <ul>
                <li>les brumes se levaient,</li>
                <li>les dragons se réveillaient,</li>
                <li>et le monde se transformait sous les yeux des curieux.</li>
            </ul>

            <p>Le Grimoire ne juge pas.</p>
            <p>Qu’il s’agisse d’un noble chevalier, d’une mage en quête de savoir ou d’un simple voyageur perdu,
                chacun peut y tracer sa propre histoire.</p>

            <p>Car le Grimoire n’est pas seulement un livre…
                C’est un passage.

                Un passage vers :
            </p>
            <ul>
                <li>des cartes interactives pensées pour les campagnes de JDR,</li>
                <li>des lieux attendant d’être parcourus,</li>
                <li>des secrets sur le point d’être révélés,</li>
                <li>des quetes prêtes à être vécues.</li>

            </ul>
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