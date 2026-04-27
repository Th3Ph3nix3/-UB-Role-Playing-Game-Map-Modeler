import '@styles/World_Carrousel.css'

import { useState, useEffect, useRef } from 'react';

export interface World {
    image: string;
    title: string;
    updatedAt: string;
    color?: string;
}

interface CarouselProps {
    worlds: World[];
    overlayColor?: string;
    WidthGap?: number;
    NbVisible?: number;
}

const WorldCarousel = function ({ worlds, overlayColor, WidthGap, NbVisible }: CarouselProps) {
    const [startIndex, setStartIndex] = useState(0);
    const [visible, setVisible] = useState(NbVisible ?? 3);
    const containerRef = useRef<HTMLDivElement>(null);

    // ─── Calcul du nombre visible basé sur le conteneur ────────
    useEffect(() => {
        if (NbVisible !== undefined) {
            const observer = new ResizeObserver(([entry]) => {
                const width = entry.contentRect.width;
                if (width <= 400) setVisible(Math.max(1, NbVisible - 2));
                else if (width <= 800) setVisible(Math.max(1, NbVisible - 1));
                else setVisible(NbVisible);
            });

            if (containerRef.current) observer.observe(containerRef.current);
            return () => observer.disconnect();
        }

        const observer = new ResizeObserver(([entry]) => {
            const width = entry.contentRect.width;
            if (width <= 400) setVisible(1);
            else if (width <= 800) setVisible(2);
            else setVisible(3);
        });

        if (containerRef.current) observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, [NbVisible]);
    // ────────────────────────────────────────────────────────────

    // Recentre si le startIndex dépasse la limite après resize
    useEffect(() => {
        const maxIndex = Math.max(0, worlds.length - visible);
        if (startIndex > maxIndex) setStartIndex(maxIndex);
    }, [visible, worlds.length]);

    const canPrev = startIndex > 0;
    const canNext = startIndex + visible < worlds.length;

    const prev = () => setStartIndex(i => Math.max(0, i - 1));
    const next = () => setStartIndex(i => Math.min(worlds.length - visible, i + 1));

    const gap = WidthGap ?? 0;
    const itemWidthPercent = (100 / visible) - gap;

    // ─── Gestion du swipe tactile ───────────────────────────────
    const touchStartX = useRef<number | null>(null);
    const touchEndX = useRef<number | null>(null);
    const SWIPE_THRESHOLD = 10;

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

        if (delta > SWIPE_THRESHOLD) next();
        else if (delta < -SWIPE_THRESHOLD) prev();

        touchStartX.current = null;
        touchEndX.current = null;
    };
    // ────────────────────────────────────────────────────────────

    return (
        <div className='Carousel-Container' ref={containerRef}>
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
                                            backgroundColor: world.color ?? overlayColor,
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