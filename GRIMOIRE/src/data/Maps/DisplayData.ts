import type { ComponentType } from 'react';

import * as Icons from '@components/Common/SVG/index';

export const ICONS: { id: string; SVG: ComponentType<any> }[] = [
    { id: 'marker', SVG: Icons.Marker },
    { id: 'inter', SVG: Icons.Inter },
    { id: 'exclam', SVG: Icons.Exclame },
    { id: 'sword', SVG: Icons.Sword },
    { id: 'shield', SVG: Icons.Shield },
];

export const SWATCHES = [
    '#ff1744',
    '#ff9800',
    '#ffc107', 
    '#ffff17',
    '#cddc39',
    '#4cce2f',
    '#00bcd4',
    '#2196f3',
    '#2979ff',
    '#9c27b0',
    '#f06292',
    '#e91e63',
    '#795548',  
    '#403636'
];
