import './overlay.css';
import './maps.css';
import styles from './cursorTooltip.module.css';

import React from 'react';
import L from 'leaflet';

import type { TooltipHandles } from '@hooks/Maps/useCursorTooltip';

import { useCursorTooltip } from '@hooks/Maps/useCursorTooltip';
import { Animate } from '@components/Common/Animation/Animate';

/**
 * Overlay context type exposing the view state and 
 * tooltip displaying state custom setter
 */
interface OverlayContextType {
    isView: boolean,
    switchIsView: () => void,
    switchIsTooltip: () => void,
    getTooltipHandlers: (tooltipText: string) => TooltipHandles,
}

const OverlayContext = React.createContext<OverlayContextType | undefined>(undefined);

/**
 * Manage the context call to interrupe any misuse 
 * @returns Returns the overlay context
 */
export function useOverlayContext() {
    const context = React.useContext(OverlayContext);
    if (!context) {
        throw new Error('useInputContext must be used within MapsProvider');
    }
    return context;
}

type OverlayProps = React.ComponentProps<'div'> & {
    children: React.ReactNode,
};

export const Overlay = React.memo(function Overlay({ children, ...remain }: OverlayProps) {

    ////////////////////// HANDLE EVENT BUBBLING //////////////////////

    const overlayRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        if (!overlayRef.current) return;

        L.DomEvent.disableClickPropagation(overlayRef.current);
        L.DomEvent.disableScrollPropagation(overlayRef.current);
    }, []);

    ////////////////////// OVERLAY CONTEXT //////////////////////

    /**
     * isView = True -> Reading Mode
     * isView = False -> Editing Mode
     */
    const [isView, setIsView] = React.useState<boolean>(true);

    const switchIsView = React.useCallback(() => {
        setIsView(prev => !prev);
    }, []);

    /**
     * isTooltip = True -> Tooltip for buttons activated
     * isTooltip = False -> Tooltip for buttons deactivated
     */
    const [isTooltip, setIsTooltip] = React.useState<boolean>(false);

    const switchIsTooltip = React.useCallback(() => {
        setIsTooltip(prev => !prev);
    }, []);
    
    ////////////////////// TOOLTIP HOOK //////////////////////

    const { tooltip, getTooltipHandlers } = useCursorTooltip();

    const tooltipClassName = [
            styles.tooltip,
            (isView) ? 'dark-2' : 'bright-2'
        ].join(' ').trim();

    ////////////////////// RETURN //////////////////////

    return (
        <div 
            id='map-overlay' 
            ref={ overlayRef } 
            { ...remain }
        >
            <OverlayContext.Provider
                value={{
                    isView, switchIsView,
                    switchIsTooltip,
                    getTooltipHandlers,
                }}
            >
                { children }
            </OverlayContext.Provider>

            <Animate
                show={ isTooltip && tooltip.visible }
                animation={ { from: { opacity: 0 }, to: { opacity: 1 }, in: '150ms' } }
            >
                <div
                    className={ tooltipClassName }
                    style={{ left: tooltip.x, top: tooltip.y }}
                >
                    {tooltip.text}
                </div>
            </Animate>
        </div>
    )
});