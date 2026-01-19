import { Activity, useEffect, useRef, useState, Children, cloneElement } from "react";

type AnimateProps = {
    show: boolean,
    animation: {
        from: Partial<CSSStyleDeclaration>,
        to: Partial<CSSStyleDeclaration>,
        in: string,
    },
    children: React.ReactNode,
    onEnter?(): void,
    onExit?():void,
    unmountOnExit?: boolean,
}

export function Animate({ show, animation, children, onEnter, onExit, unmountOnExit = true }: AnimateProps) {
    const child = Children.only(children);

    const [render, setRender] = useState<boolean>(false);
    const elRef = useRef<HTMLElement | null>(null);
    
    const trans = Object.keys(animation.to)
    .map(key => [key.replace(/[A-Z]/g, c => '-' + c.toLowerCase()), animation.in].join(' ').trim())
    .join(', ').trim();

    const animatedEl = cloneElement(child as any, { 
        ref: elRef,
        style: {
            ...(child as any).props?.style ?? {},
            ...animation.from,
            transition: trans 
        },
    });

    const onEnd = (e: TransitionEvent) => {
        e.currentTarget?.removeEventListener('transitionend', onEnd as EventListener);
        setRender((show));
        onExit?.()

    }   

    useEffect(() => {
        if (show) setRender(true);

        const el = elRef.current;
        if (!el) return;

        if (show) {
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    Object.assign(el.style, animation.to as any);
                    onEnter?.();
                });
            });
        }
        else {
            el.addEventListener('transitionend', onEnd as EventListener);

            Object.assign(el.style, animation.from as any);
        }
        
        return () => {
            const el = elRef.current;
            if (!el) return;

            el.removeEventListener('transitionend', onEnd as EventListener);
        }
    }, [show, render, animation.from, animation.to, animation.in, unmountOnExit, onEnter, onExit]);

    return (
        unmountOnExit ? render ? animatedEl : null :
        <Activity mode={render ? 'visible' : 'hidden' }>
            {animatedEl}
        </Activity>
    )
}