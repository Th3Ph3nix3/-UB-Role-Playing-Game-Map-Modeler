import Univert from '@images/Univert.png';
import Illu_map1 from '@images/Illu_map1.png';
import Illu_map2 from '@images/Illu_map2.png';
import Map_medieval from '@images/Illu_Map_medieval.png';
import Map_futurist from '@images/Illu_Map_futurist.png';

const Body = function ({ Connected }: { Connected: Boolean }) {
    return <main className='Contenue-Main-Page'>
        <div className='Titre-Main-Page' >
            <h1>Your worlds, always at hand.</h1>
            <h1>Plan, reveal, and forge your strategies as you play.</h1>
            <h1>Shared with your party. In real time.</h1>
            <div className='Containeur-Call-To-Action'>
                <a href={Connected ? "/lobby" : "/Register"} className='Call-To-Action'>
                    {Connected ? "Enter your worlds" : "Create your account"}
                </a>
            </div>
        </div>

        <section className='Main-Page-Section1'>
            <h1>Bring all your worlds into one place</h1>

            <div className='Texte-Ordinateur'>
                <p>One map. Every player. No one left behind.</p>
                <p>
                    With Atlas, import the map of your world and share it instantly with your entire group.
                    Whether you're playing around a table or across continents, every player gets their own
                    live view, markers appear in real time, keeping everyone in the story together.
                </p>
                <p>
                    No more pointing at a screen, no more "where are we again?", just a clear, shared
                    vision of your adventure, exactly when you need it.
                </p>
                <p>
                    Once you log in, all your campaigns appear as a solar system. Click a planet to dive
                    back into a world, or tap the sun to spark a brand-new one.
                </p>
            </div>

            <div className='Texte-telephone'>
                <p>One map. Every player. No one left behind.</p>
                <p>
                    Import your world map and share it with your whole group, live markers,
                    real-time updates, whether you're at the same table or across the globe.
                </p>
                <p>
                    Log in and find all your campaigns laid out like a solar system.
                    Tap a planet to return to a world, tap the sun to create a new one.
                </p>
            </div>

            <div className='Image-Glow-Container'>
                <img src={Univert} alt="Univert" />
            </div>
        </section>

        <section className='Main-Page-Section2'>
            <h1>Give life to your map</h1>

            <div className='Texte-Ordinateur'>
                <p>Mark what matters. Shape the story.</p>
                <p>
                    Switch to edit mode with a single toggle and start building your world.
                    <br />
                    The <img src="src/assets/images/svg/icons/add.svg" alt="Add_Icon" className='Icon' />button lets you drop markers anywhere on the map, choose their icon,
                    color, title, subtitle, and a full description to enrich your lore.
                    <br /><br />
                    The <img src="src/assets/images/svg/icons/cursor.svg" alt="Cursor_Icon" className='Icon' />lets you move, rename, or restyle any existing marker without
                    disrupting the session.
                    <br /><br />
                    The <img src="src/assets/images/svg/icons/forth-arrow.svg" alt="reverse-forth-arrow_Icon" className='Icon' style={{ transform: 'scaleX(-1)' }}/>and <img src="src/assets/images/svg/icons/forth-arrow.svg" alt="forth-arrow_Icon" className='Icon' />buttons keep you safe from accidental changes, explore freely,
                    knowing you can always step back.
                </p>
            </div>

            <div className='Texte-telephone'>
                <p>Mark what matters. Shape the story.</p>
                <p>
                    One toggle switches you into edit mode. Drop markers, pick icons and colors,
                    write titles and descriptions, then undo anything with a tap.
                </p>
            </div>

            <div className='Image-Superposee'>
                <img src={Illu_map1} alt="Illustration d'une carte de jeu" />
                <img src={Illu_map2} alt="Illustration d'une carte de jeu" />
            </div>
            <p className='Texte-Legend'>Example of a map</p>

            <div className='Texte-Ordinateur'>
                <p>And when the session is live, everything stays clean.</p>
                <p>
                    Outside of edit mode, clicking a marker only reveals its title, subtitle, and description,
                    no accidental edits mid-session.
                    <br /><br />
                    The <img src="src/assets/images/svg/icons/add.svg" alt="Add_Icon" className='Icon' />on the left lets you add a new map to your game as your adventure expands.
                    <br /><br/>
                    The <img src="src/assets/images/svg/icons/workplace.svg" alt="workplace_Icon" className='Icon' />switches between maps seamlessly, perfect for campaigns
                    that travel far and wide.
                    <br /><br />
                    The <img src="src/assets/images/svg/icons/marker.svg" alt="Marker_Icon" className='Icon' />gives you a full overview of every point of interest.
                    <br /><br />
                    The <img src="src/assets/images/svg/icons/setting.svg" alt="Setting_Icon" className='Icon' />opens your game settings, while the <img src="src/assets/images/svg/icons/inter.svg" alt="Inter_Icon" className='Icon' />displays
                    your game name and password at a glance.
                    <br /><br />
                    And the <img src="src/assets/images/svg/icons/home.svg" alt="Home_Icon" className='Icon' />always brings you home.
                </p>
            </div>

            <div className='Texte-telephone'>
                <p>And when the session is live, everything stays clean.</p>
                <p>
                    Outside edit mode, markers are read-only, no accidents mid-session.
                    Switch maps, browse your marker list, check settings, or head home,
                    all from a single toolbar.
                </p>
            </div>
        </section>

        <section className='Main-Page-Section3'>
            <h1>Change the theme to match your universe</h1>

            <div className='Texte-Ordinateur'>
                <p>Your world has a look. Your interface should too.</p>
                <p>
                    Atlas adapts to your universe with multiple color themes, from torchlit medieval
                    kingdoms to neon-lit futuristic empires. Switch themes in seconds and let the
                    atmosphere set the tone before the first die is rolled.
                </p>
            </div>

            <div className='Texte-telephone'>
                <p>Your world has a look. Your interface should too.</p>
                <p>
                    Switch between themes, medieval, futuristic, and more,
                    so the atmosphere hits the moment players open the map.
                </p>
            </div>

            <div className='Image-Superposee-Inverse'>
                <img src={Map_medieval} alt="Illustration d'une carte avec le thème médiéval" />
                <img src={Map_futurist} alt="Illustration d'une carte avec le thème futuriste" />
            </div>
            <p className='Texte-Legend'>Theme "Medieval" and "Futurist"</p>

            <div className='Texte-Ordinateur'>
                <p>Every detail in service of immersion.</p>
                <p>
                    We built Atlas because we know how much atmosphere matters at the table.
                    The right colors, the right fonts, the right mood, they don't just look good,
                    they pull everyone deeper into the fiction. Choose a theme that fits your world,
                    and let Atlas disappear into the background so your story can take center stage.
                </p>
            </div>

            <div className='Texte-telephone'>
                <p>Every detail in service of immersion.</p>
                <p>
                    We built Atlas because atmosphere matters. The right theme pulls everyone
                    into the fiction, so the tool disappears and the story takes over.
                </p>
            </div>
        </section>

        <div className='Bas-De-Page'>
            <div className='Containeur-Call-To-Action'>
                <a href={Connected ? "/lobby" : "/Register"} className='Call-To-Action'>
                    {Connected ? "Enter your worlds" : "Create your account"}
                </a>
            </div>
            {!Connected && (
                <p>or <a className='Lien-Redirection' href="/Login">Log in</a></p>
            )}
        </div>
    </main>
}

export default Body;