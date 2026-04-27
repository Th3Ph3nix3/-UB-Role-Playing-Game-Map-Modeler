import React from "react";

export type AnimationProp = {
    from: React.CSSProperties,
    to: React.CSSProperties,
    in: string,
}

type AnimateProps = {
    show: boolean,
    animation: AnimationProp,
    children: React.ReactNode,
}

export function Animate({ show, animation, children }: AnimateProps) {
    
    const child = React.Children.only(children);
    const elRef = React.useRef<HTMLDivElement | null>(null);

    // Should the child be rendered
    const [render, setRender] = React.useState<boolean>(false); 

    // Create the transition to add in the child style
    const trans = React.useMemo(() => {
        return Object.keys(animation.to).map(key => [key.replace(/[A-Z]/g, c => '-' + c.toLowerCase()), animation.in].join(' ').trim()).join(', ').trim();
    }, [animation.from, animation.to, animation.in]);

    React.useEffect(() => {
        if (show) setRender(true);
    }, [show]);

    if (render || show) return React.cloneElement(child as any, { 
        onTransitionEnd: () => { if (!show) setRender(false) },
        ref: elRef,
        style: {
            ...(child as any).props?.style ?? {},
            ...((show && render) ? animation.to : animation.from),
            transition: trans 
        },
    });

    return null;
}