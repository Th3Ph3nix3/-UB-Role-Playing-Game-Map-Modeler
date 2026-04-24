import '@styles/World_Carrousel.css'

import { useState, useEffect, useRef } from 'react';

export interface World {
    image: string;
    title: string;
    updatedAt: string;
}

interface CarouselProps {
    worlds: World[];
    overlayColor?: string;
}

// Hook pour détecter la taille de l'écran
const useVisible = () => {
    const [visible, setVisible] = useState(3);

    useEffect(() => {
        const update = () => {
            if (window.innerWidth <= 600) setVisible(1);
            else if (window.innerWidth <= 900) setVisible(2);
            else setVisible(3);
        };
        update();
        window.addEventListener('resize', update);
        return () => window.removeEventListener('resize', update);
    }, []);

    return visible;
};

const WorldCarousel = function ({ worlds, overlayColor }: CarouselProps) {
    const [startIndex, setStartIndex] = useState(0);
    const VISIBLE = useVisible();

    // Recentre si le startIndex dépasse la limite après resize
    useEffect(() => {
        const maxIndex = Math.max(0, worlds.length - VISIBLE);
        if (startIndex > maxIndex) setStartIndex(maxIndex);
    }, [VISIBLE, worlds.length]);

    const canPrev = startIndex > 0;
    const canNext = startIndex + VISIBLE < worlds.length;

    const prev = () => setStartIndex(i => Math.max(0, i - 1));
    const next = () => setStartIndex(i => Math.min(worlds.length - VISIBLE, i + 1));

    const itemWidthPercent = 100 / VISIBLE;

    // ─── Gestion du swipe tactile ───────────────────────────────
    const touchStartX = useRef<number | null>(null);
    const touchEndX = useRef<number | null>(null);
    const SWIPE_THRESHOLD = 10; // px minimum pour déclencher

    const onTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
        touchEndX.current = null;
    };

    const onTouchMove = (e: React.TouchEvent) => {
        touchEndX.current = e.touches[0].clientX;
    };

    const onTouchEnd = () => {
        if (touchStartX.current === null || touchEndX.current === null) return;
        const delta = touchStartX.current - touchEndX.current;

        if (delta > SWIPE_THRESHOLD) next();       // swipe gauche → suivant
        else if (delta < -SWIPE_THRESHOLD) prev();  // swipe droite → précédent

        touchStartX.current = null;
        touchEndX.current = null;
    };
    // ────────────────────────────────────────────────────────────

    return (
        <div className='Carousel-Container'>
            <button
                className={`Carousel-Arrow Carousel-Arrow-Left ${!canPrev ? 'Carousel-Arrow-Hidden' : ''}`}
                onClick={prev}
                aria-label="Précédent"
            >
                ‹
            </button>
            <div
                className='Carousel-Viewport'
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
            >
                <div
                    className='Carousel-Track'
                    style={{ transform: `translateX(-${startIndex * itemWidthPercent}%)` }}
                >
                    {worlds.map((world, i) => (
                        <div className='Carousel-Item' key={i} style={{ width: `${itemWidthPercent}%` }}>
                            <div className='Image-Cercle'>
                                <div className='Image-Cercle-Round Image-Cercle-Round-Carrousel'>
                                    <a href="/WorkInProgress">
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