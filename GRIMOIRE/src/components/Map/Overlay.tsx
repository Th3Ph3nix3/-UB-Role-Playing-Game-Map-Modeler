import './overlay.css';
import './maps.css';

import React from 'react';
import L from 'leaflet';

interface ViewContextType {
    isView: boolean,
    switchIsView: () => void,
    isTooltip: boolean,
    switchIsTooltip: () => void,
}

const ViewContext = React.createContext<ViewContextType | undefined>(undefined);

export function useViewContext() {
    const context = React.useContext(ViewContext);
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

    ////////////////////// OVERLAY STATES //////////////////////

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
    
    ////////////////////// RETURN //////////////////////

    return (
        <div 
            id='map-overlay' 
            ref={ overlayRef } 
            { ...remain }
        >
            <ViewContext.Provider
                value={{
                    isView, switchIsView,
                    isTooltip, switchIsTooltip,
                }}
            >
                { children }
            </ViewContext.Provider>
        </div>
    )
});