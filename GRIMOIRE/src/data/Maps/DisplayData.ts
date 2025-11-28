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
    '#403636', 
    '#ff1744', 
    '#2979ff', 
    '#4cce2f', 
    '#ffff17'
];