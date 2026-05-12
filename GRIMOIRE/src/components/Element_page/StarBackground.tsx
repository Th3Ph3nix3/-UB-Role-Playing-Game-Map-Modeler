import { useEffect, useState } from "react";
import { Particles, initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const StarBackground = function () {
    const [init, setInit] = useState(false);

    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        }).then(() => setInit(true));
    }, []);

    return init ? (
        <Particles
            id="stars"
            options={{
                fullScreen: { enable: true, zIndex: -1 },
                particles: {
                    number: { value: 200 },
                    color: { value: "#ffffff" },
                    opacity: { value: { min: 0.1, max: 0.8 } },
                    size: { value: { min: 0.5, max: 2 } },
                    move: { enable: false },
                },
            }}
        />
    ) : null;
};

export default StarBackground;