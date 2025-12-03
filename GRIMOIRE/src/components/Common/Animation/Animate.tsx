import { useEffect, useRef, useState, Children, cloneElement } from "react";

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

    const onEnd = () => setRender((!unmountOnExit || show));

    useEffect(() => {
        if (show) setRender(true);

        const el = elRef.current;
        if (!el) return;

        if (show) {
            Object.assign(el.style, animation.to as any);
            onEnter?.();
        }
        else {
            el.addEventListener('transitionend', onEnd);

            Object.assign(el.style, animation.from as any);
            onExit?.(); 
        }
        
        return () => {
            const el = elRef.current;
            if (!el) return;

            el.removeEventListener('transitionend', onEnd);
        }
    }, [show, render, animation.from, animation.to, animation.in, unmountOnExit, onEnter, onExit]);

    return (render) ? animatedEl : null
}