import { Link } from 'react-router-dom';
import * as Icons from '@components/Common/SVG/index.ts'

const Footer = function () {
    return <footer>
        <div className="transition"></div>
        <div className="element_footer">

            <div className="gauche">
                <a href="https://creativecommons.org/" target="_blank" rel="noopener noreferrer">Grimoire  © 2025</a>
                <p>Par Hugo Linard, Remi Rees, Teo Latacz et Noa Chenel</p>
            </div>

            <div className="centre">
                <div className="menu" id="menu">
                    <ul>
                        <li><Link to="/">Accueil</Link></li>
                        <li><Link to="/lobby">Lobby</Link></li>
                        <li><Link to="/Contact">Contact</Link></li>
                    </ul>
                </div>

                <div className="reseau">
                    <ul>
                        <li>
                            <a href="mailto:grimoire.jdr@gerome.fr">
                                <Icons.Mail />
                            </a>
                        </li>
                        <li>
                            <a href="https://github.com/Th3Ph3nix3/-UB-Role-Playing-Game-Map-Modeler" target="_blank" rel="noopener noreferrer">
                                <Icons.Github />
                            </a>
                        </li>
                        <li>
                            <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer">
                                <Icons.Linkedin />
                            </a>
                        </li>
                    </ul>
                </div>

            </div>

            <div className="droite">
                <p>Sous licence en vertu de</p>
                <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-ND 4.0</a>
            </div>

        </div>
    </footer>;
}

export default Footer;