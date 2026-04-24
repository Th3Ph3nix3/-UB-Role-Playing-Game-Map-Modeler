import '@styles/World_Carrousel.css'

import { useState } from 'react';

export interface World {
    image: string;
    title: string;
    updatedAt: string;
}

interface CarouselProps {
    worlds: World[];
    overlayColor?: string;
}

const WorldCarousel = function ({ worlds, overlayColor }: CarouselProps) {
    const [startIndex, setStartIndex] = useState(0);
    const VISIBLE = 3;

    const canPrev = startIndex > 0;
    const canNext = startIndex + VISIBLE < worlds.length;

    const prev = () => setStartIndex(i => Math.max(0, i - 1));
    const next = () => setStartIndex(i => Math.min(worlds.length - VISIBLE, i + 1));

    const itemWidthPercent = 100 / VISIBLE;

    return (
        <div className='Carousel-Container'>
            <button
                className={`Carousel-Arrow Carousel-Arrow-Left ${!canPrev ? 'Carousel-Arrow-Hidden' : ''}`}
                onClick={prev}
                aria-label="Précédent"
            >
                ‹
            </button>
            <div className='Carousel-Viewport'>
                <div
                    className='Carousel-Track'
                    style={{ transform: `translateX(-${startIndex * itemWidthPercent}%)` }}
                >
                    {worlds.map((world, i) => (
                        <div className='Carousel-Item' key={i} style={{ width: `${itemWidthPercent}%` }}>
                            <div className='Image-Cercle'>
                                <div className='Image-Cercle-Round Image-Cercle-Round-Carrousel'>
                                    <a href="">
                                        <img src={world.image} alt={world.title} />
                                    </a>
                                    {overlayColor && (
                                        <div style={{
                                            position: 'absolute',
                                            inset: 0,
                                            backgroundColor: overlayColor,
                                            borderRadius: 'inherit',
                                            pointerEvents: 'none',
                                        }} />
                                    )}
                                </div>
                                <p className='World-Title'>{world.title}</p>
                                <p className='World-Date'>{world.updatedAt}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <button
                className={`Carousel-Arrow Carousel-Arrow-Right ${!canNext ? 'Carousel-Arrow-Hidden' : ''}`}
                onClick={next}
                aria-label="Suivant"
            >
                ›
            </button>
        </div>
    );
};

export default WorldCarousel;