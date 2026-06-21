import React from 'react';

export type TooltipState = {
    visible: boolean;
    x: number;
    y: number;
    text: string;
};

export type TooltipHandles = {
    onMouseEnter: () => void,
    onMouseMove: (e: React.MouseEvent<Element, MouseEvent>) => void,
    onMouseLeave: () => void,
}

export function useCursorTooltip(offsetX = 12, offsetY = 12) {

    const [tooltip, setTooltip] = React.useState<TooltipState>({
        visible: false,
        x: 0,
        y: 0,
        text: "",
    });

    /**
     * Methods to deconstruct in the element props
     * @param text Text to display on the tooltip
     * @returns An object containing the three methods to manage the tooltip : onMouseEnter, onMouseMove, onMouseLeave
     */
    const getTooltipHandlers = React.useCallback((text: string): TooltipHandles => ({

        onMouseEnter: () => setTooltip(prev => ({ ...prev, visible: true, text })),

        onMouseMove: (e: React.MouseEvent) =>
            setTooltip(prev => ({
                ...prev,
                x: e.clientX + offsetX,
                y: e.clientY + offsetY,
            })),

        onMouseLeave: () => setTooltip(prev => ({ ...prev, visible: false })),

    }),[offsetX, offsetY]);

    return { tooltip, getTooltipHandlers };
}