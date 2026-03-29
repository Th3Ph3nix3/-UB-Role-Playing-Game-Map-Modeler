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
    const [render, setRender] = useState<boolean>(show); // Initialize with current show state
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

    useEffect(() => {
        if (show) {
            setRender(true);
            const el = elRef.current;
            if (!el) return;

            requestAnimationFrame(() => {
                Object.assign(el.style, animation.to as any);
                onEnter?.();
            });
        }
    }, [show]);

    // Separate effect for exit animation
    useEffect(() => {
        if (!show && render) {
            const el = elRef.current;
            if (!el) return;

            const handleTransitionEnd = (e: TransitionEvent) => {
                e.stopPropagation();
                setRender(false);
                onExit?.();
            };

            Object.assign(el.style, animation.from as any);
            el.addEventListener('transitionend', handleTransitionEnd);

            return () => {
                el.removeEventListener('transitionend', handleTransitionEnd);
            };
        }
    }, [show, render]);

    if (unmountOnExit) {
        return render ? animatedEl : null;
    }

    return (
        <Activity mode={render ? 'visible' : 'hidden'}>
            {animatedEl}
        </Activity>
    );
}
