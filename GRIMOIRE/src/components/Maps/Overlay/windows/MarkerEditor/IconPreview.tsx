import styles from './iconPreview.module.css';

import type { ComponentProps, ComponentType } from "react";

import { useRef, useEffect, useState } from 'react';

import { IconButton } from '@components/Common/IconButton/IconButton.tsx';
import * as Icons from '@components/Common/SVG/index.ts';

type MarkerPreviewProps = ComponentProps<'div'> & {
    size?: number,
    magnitude?: number,
    Icon: ComponentType<any>,
    color: string,
};

export function IconPreview({ size = 150, magnitude = 10, Icon, color, className, ...remain }: MarkerPreviewProps) {
    
    className = [styles.markerpreview, className].join(' ').trim();

    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [isSwitch, setIsSwitch] = useState<boolean>(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        drawCheckerPattern(ctx, canvas.width, canvas.height, magnitude, 
            (isSwitch) ? '#acacacff' : '#636363ff', 
            (isSwitch) ? '#d7d7d7ff' : '#292929ff');
    }, [isSwitch]);

    return (
        <div 
        className={className}
        {...remain}>
            <canvas ref={canvasRef} width={size} height={size} />
            <Icon className={styles.icon} style={{ fill: color }} />
            <IconButton onClick={() => setIsSwitch(prev => !prev)} className={(isSwitch) ? 'active' : ''}>
                {(isSwitch) ? <Icons.LightOff /> : <Icons.LightOn />}
            </IconButton>
        </div>
    );
}

function drawCheckerPattern(ctx: CanvasRenderingContext2D, width: number, height: number, size: number, color1: string, color2: string) {
    for (let y = 0; y < height; y += size) {
        for (let x = 0; x < width; x += size) {
            const isEven = ((x / size + y / size) % 2) === 0;
            ctx.fillStyle = isEven ? color1 : color2;
            ctx.fillRect(x, y, size, size);
        }
    }
}