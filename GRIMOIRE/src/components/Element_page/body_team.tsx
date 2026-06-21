import BackButton from "@components/BackButton/Back_Button.tsx"

const Body = function(){
    return <>
        <BackButton/>
        <div className="OtherPage">
            <h1 className="h1_OtherPage">Our Team</h1>
            <h3 className="h3_OtherPage">Last updated: April 25, 2026</h3>

            <h2 className="h2_OtherPage">Who We Are</h2>
            <p className="p_OtherPage">
                We are a team of 4 students in a Bachelor of Technology in Computer Science, each with different professional goals and an outsider who came to help us.
            </p>

            <h2 className="h2_OtherPage">Our Mission</h2>
            <p className="p_OtherPage">
                Some of us who have already played role-playing games realized that it's difficult to visualize the same environment while playing, so we decided to create a tool to help with role-playing games as part of our second-year BUT project.
            </p>

            <h2 className="h2_OtherPage">Meet the Team</h2>

            <p className="p_OtherPage"><strong>Hugo / Th3_Ph3nix</strong></p>
            <p className="p_Paragraph">
                Wishing to work in cybersecurity in the future, he took charge of developing many elements of the site, some ancillary pages, the API, and the site's database.
            </p>

            <p className="p_OtherPage"><strong>Noa / Noarbre</strong></p>
            <p className="p_Paragraph">
                Wishing to be a business owner in the future, he took charge of creating many pages of the website as well as connecting it to the website's database.
            </p>

            <p className="p_OtherPage"><strong>Rémi / Un3xpct3d5</strong></p>
            <p className="p_Paragraph">
                Wishing to work in the video game industry in the future, he took charge of creating many pages of the website as well as connecting it to the website's database.
            </p>

            <p className="p_OtherPage"><strong>Téo / Cozhmisus</strong></p>
            <p className="p_Paragraph">
                Wishing to work in computer science research or bioinformatics in the future, he took charge of creating all the components of the map
            </p>

            <p className="p_OtherPage"><strong>May-Liane / bloodyredberry — External advisor</strong></p>
            <p className="p_Paragraph">
                Talented and highly experienced in website design, she enabled the entire team to rework and create a new, more professional and higher-quality version of the website's visuals. Thank you for her help and great generosity.
            </p>

            <h2 className="h2_OtherPage">Our Values</h2>
            <p className="p_OtherPage">
                These are the principles that guide every decision we make at Atlas.
            </p>
            <ul className="ul_OtherPage">
                <li className="li_OtherPage">
                    <strong>Imagination —</strong> We believe that every great adventure starts with a
                    shared vision. Atlas exists to help you bring that vision to life.
                </li>
                <li className="li_OtherPage">
                    <strong>Collaboration —</strong> The best stories are always written together. We build
                    tools that connect game masters and players around a common world.
                </li>
                <li className="li_OtherPage">
                    <strong>Simplicity —</strong> Powerful features should never come at the cost of ease
                    of use. We design every part of Atlas to be intuitive and accessible to everyone.
                </li>
                <li className="li_OtherPage">
                    <strong>Passion —</strong> We are players ourselves. That passion for tabletop
                    role-playing games is what drives every decision we make and every feature we build.
                </li>
            </ul>
        </div>
    </>
}

export default Body;