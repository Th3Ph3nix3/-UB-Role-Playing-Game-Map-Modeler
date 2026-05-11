import styles from './colorHue.module.css';

import type { ComponentProps, MouseEvent } from "react";

import { useEffect, useRef } from "react";

type ColorHueProps = ComponentProps<'canvas'> & {
    size?: number,
    onColorChange?(color: string): void
}

export function ColorHue ({ size = 150, className, onColorChange, onClick, ...remain }: ColorHueProps) {

    className = [styles.hue, className].join(' ').trim();

    const canvasRef = useRef<HTMLCanvasElement>(null);

    function getClickedColor(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, e: MouseEvent<HTMLCanvasElement>) {
        const rect = canvas.getBoundingClientRect();
        const offsetX = e.clientX - rect.left;
        const offsetY = e.clientY - rect.top;
        const x = Math.round((offsetX / canvas.clientWidth) * canvas.width);
        const y = Math.round((offsetY / canvas.clientHeight) * canvas.height);

        const imgData = ctx.getImageData(x, y, 1, 1);
        const rgb = `rgb(${imgData.data[0]}, ${imgData.data[1]}, ${imgData.data[2]})`;

        return rgb;
    }

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return;

        const ctx = canvas.getContext('2d')
        if (!ctx) return;

        // Source - https://stackoverflow.com/a
        // Posted by Богуслав Павлишинець
        // Retrieved 2025-11-07, License - CC BY-SA 4.0

        let gradient = ctx.createLinearGradient(0, 0, canvas.width, 0)

        gradient.addColorStop(0, '#ff0000')
        gradient.addColorStop(1 / 6, '#ffff00')
        gradient.addColorStop((1 / 6) * 2, '#00ff00')
        gradient.addColorStop((1 / 6) * 3, '#00ffff')
        gradient.addColorStop((1 / 6) * 4, '#0000ff')
        gradient.addColorStop((1 / 6) * 5, '#ff00ff')
        gradient.addColorStop(1, '#ff0000')
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)

        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)')
        gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0)')
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)')
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)

        gradient.addColorStop(0, 'rgba(0, 0, 0, 0)')
        gradient.addColorStop(0.5, 'rgba(0, 0, 0, 0)')
        gradient.addColorStop(1, 'rgba(0, 0, 0, 1)')
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, canvas.width, canvas.height)
    }, []);

    return (
        <canvas 
            ref={canvasRef}    
            height={size} 
            width={size}
            className={className}
            onClick={(e) => {
                onClick?.(e);

                const canvas = canvasRef.current
                if (!canvas) return;

                const ctx = canvas.getContext('2d');
                if (!ctx) return;

                onColorChange?.(getClickedColor(canvas, ctx, e));
            }}
            {...remain}
        />
    )
}