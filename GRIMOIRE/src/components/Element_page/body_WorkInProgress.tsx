import BackButton from "@components/BackButton/Back_Button.tsx"
import Bulldozer from "@components/Common/SVG/Bulldozer"
import Crane from "@components/Common/SVG/Crane"
import HardHat from "@components/Common/SVG/HardHat"
import Hammer from "@components/Common/SVG/Hammer"

import "@styles/Body_WorkInProgress.css"

const Body = function () {
    return <main className="Main-WorkInProgress">
        <BackButton />
        <div className="Petit-SVG">
            <Hammer className="Marteau neon-svg1"/>
        </div>
        <h1>Work In Progress</h1>
        <p>This page is under construction</p>
        <p>Don't hesitate to retest yesterday</p>
        <div className="Travaux-SVG">
            <Bulldozer className="neon-svg1" />
            <HardHat className="Chapeau-Construction neon-svg2" />
            <Crane className="sens-Inverse neon-svg2" />
        </div>
    </main>
}

export default Body;