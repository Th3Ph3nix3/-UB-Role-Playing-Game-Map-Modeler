import './overlay.css';
import './maps.css';

import React from 'react';
import L from 'leaflet';

import type { TooltipHandles } from '@hooks/Maps/useCursorTooltip';

import { useCursorTooltip } from '@hooks/Maps/useCursorTooltip';
import { CursorTooltip } from '@components/Map/Modules/CurorTooltip';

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
     * 
     * !!!!! TO CHANGE FOR CSS USE ONLY (CHANGING VARIABLE)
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

    ////////////////////// CONTEXT PROPS //////////////////////

    const contextValue = React.useMemo(() => ({
        isView,
        switchIsView,
        switchIsTooltip,
        getTooltipHandlers,
    }), [isView, switchIsView, switchIsTooltip, getTooltipHandlers]);

    ////////////////////// RETURN //////////////////////

    return (
        <div 
            id='map-overlay' 
            ref={ overlayRef } 
            { ...remain }
        >
            <OverlayContext.Provider value={ contextValue }>
                { children }
            </OverlayContext.Provider>
            
            <CursorTooltip
                tooltip={ tooltip }
                show={ isTooltip }
                addedClass={ isView ? 'bright-2' : 'dark-2' }
            />
        </div>
    )
});