import '@styles/Footer.css';
import { FaReddit, FaDiscord, FaTwitch, FaGithub, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
// import { Link } from 'react-router-dom';
// import * as Icons from '@components/Common/SVG/index.ts'

const Footer = function () {
    return <footer>
        <div className="transition"></div>
        <div className="element_footer">
            <div className="Links">
                <div className="Legal">
                    <h2>Legal</h2>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>Privacy policy</a>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>Terms of service</a>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>Copywrite</a>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>Cookies</a>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>Accessibility</a>
                </div>
                <div className="Question">
                    <h2>A question ?</h2>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>Need help ?</a>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>FAQ</a>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>Changelog</a>
                </div>
                <div className="Social">
                    <div className="LetsChat">
                        <h2>Let's chat !</h2>
                        <div className='Icons'>
                            <a className="icon" href='https://www.reddit.com/r/reactjs/'><FaReddit size={30} /></a>
                            <a className="icon" href="https://discord.gg/nothingtech"><FaDiscord size={30} /></a>
                            <a className="icon" href='https://www.twitch.tv/directory/category/satisfactory'><FaTwitch size={30} /></a>
                        </div>
                    </div>
                    <div className="StayTuned">
                        <h2>Stay Tuned</h2>
                        <p className='signNewsletter'>Sign up to our newsletter</p>
                        <div className='Icons'>
                            <a className="icon" href="https://github.com/Th3Ph3nix3>"><FaGithub size={30} /></a>
                            <a className="icon" href='https://x.com/debian'><FaXTwitter size={30} /></a>
                            <a className="icon" href='https://www.instagram.com/etii_bde?igsh=amMydTNwdWV2N2Rh/'><FaInstagram size={30} /></a>
                        </div>
                    </div>
                </div>
                <div className="AboutUs">
                    <h2>About us</h2>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>Our Team</a>
                    <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1&pp=ygUIcmlja3JvbGygBwE%3D'>New Hires and Partenerships</a>
                    ...
                </div>
            </div>
            <p className='MentionsLegales'>Copyright ©2026 Grimoire. All rights reserved.</p>
        </div>
    </footer>;
}

export default Footer;


// <div className="gauche">
//     <a href="https://creativecommons.org/" target="_blank" rel="noopener noreferrer">Grimoire  © 2025</a>
//     <p>Par Hugo Linard, Rémi Rees, Téo Latacz et Noa Chenel</p>
// </div>

// <div className="centre">
//     <div className="menu" id="menu">
//         <ul>
//             <li><Link to="/">Accueil</Link></li>
//             <li><Link to="/lobby">Lobby</Link></li>
//             <li><Link to="/Contact">Contact</Link></li>
//         </ul>
//     </div>

//     <div className="reseau">
//         <ul>
//             <li>
//                 <a href="mailto:grimoire.jdr@gerome.fr">
//                     <Icons.Mail />
//                 </a>
//             </li>
//             <li>
//                 <a href="https://github.com/Th3Ph3nix3/-UB-Role-Playing-Game-Map-Modeler" target="_blank" rel="noopener noreferrer">
//                     <Icons.Github />
//                 </a>
//             </li>
//             <li>
//                 <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer">
//                     <Icons.Linkedin />
//                 </a>
//             </li>
//         </ul>
//     </div>

// </div>

// <div className="droite">
//     <p>Sous licence en vertu de</p>
//     <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-ND 4.0</a>
// </div>
