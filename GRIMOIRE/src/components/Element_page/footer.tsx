import '@styles/Footer.css';
import { FaReddit, FaDiscord, FaTwitch, FaGithub, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

/**
 * Footer — Composant global de pied de page
 * Affiché sur toutes les pages, il regroupe les liens légaux,
 * l'aide, les réseaux sociaux et les informations sur l'équipe.
 */
const Footer = function () {
    return <footer>

        {/* Dégradé décoratif de transition entre le contenu et le footer */}
        <div className="transition"></div>

        <div className="element_footer">
            <div className="Links">

                {/* Colonne 1 : Liens légaux */}
                <div className="Legal">
                    <h2>Legal</h2>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>Privacy policy</a>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>Terms of service</a>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>Copywrite</a>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>Cookies</a>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>Accessibility</a>
                </div>

                {/* Colonne 2 : Aide et support */}
                <div className="Question">
                    <h2>A question ?</h2>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>Need help ?</a>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>FAQ</a>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>Changelog</a>
                </div>

                {/* Colonne 3 : Réseaux sociaux, divisés en deux sous-sections */}
                <div className="Social">

                    {/* Sous-section : Communauté (Reddit, Discord, Twitch) */}
                    <div className="LetsChat">
                        <h2>Let's chat !</h2>
                        <div className='Icons'>
                            <a className="icon" href='https://www.reddit.com/r/reactjs/'><FaReddit size={30} /></a>
                            <a className="icon" href="https://discord.gg/nothingtech"><FaDiscord size={30} /></a>
                            <a className="icon" href='https://www.twitch.tv/directory/category/satisfactory'><FaTwitch size={30} /></a>
                        </div>
                    </div>

                    {/* Sous-section : Actualités et newsletter (GitHub, X, Instagram) */}
                    <div className="StayTuned">
                        <h2>Stay Tuned</h2>
                        <p className='signNewsletter'>Sign up to our newsletter</p>
                        <div className='Icons'>
                            <a className="icon" href="https://github.com/Th3Ph3nix3"><FaGithub size={30} /></a>
                            <a className="icon" href='https://x.com/debian'><FaXTwitter size={30} /></a>
                            <a className="icon" href='https://www.instagram.com/etii_bde?igsh=amMydTNwdWV2N2Rh/'><FaInstagram size={30} /></a>
                        </div>
                    </div>
                </div>

                {/* Colonne 4 : À propos de l'équipe — TODO : compléter les liens */}
                <div className="AboutUs">
                    <h2>About us</h2>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>Our Team</a>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>New Hires and Partenerships</a>
                    ...
                </div>

            </div>

            {/* Mention légale de copyright en bas de page */}
            <p className='MentionsLegales'>Copyright ©2026 Atlas. All rights reserved.</p>
        </div>

    </footer>;
}

export default Footer;