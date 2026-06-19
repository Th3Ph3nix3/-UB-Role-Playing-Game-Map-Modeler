import React from "react";

export type AnimationProp = {
    from: React.CSSProperties,
    to: React.CSSProperties,
    in: string,
}

type AnimateProps = {
    show: boolean,
    animation: AnimationProp,
    children: React.ReactElement<any>,
}

export const Animate = React.memo(({ show, animation, children }: AnimateProps) => {
    
    // Should the child be rendered
    const [render, setRender] = React.useState<boolean>(false);
    // Should the child enter it's "to" state
    const [enter, setEnter] = React.useState<boolean>(false); 

    // Create the transition to add in the child style
    const transition = React.useMemo(() => {
        return Object.keys(animation.to).map(key => [key.replace(/[A-Z]/g, c => '-' + c.toLowerCase()), animation.in].join(' ').trim()).join(', ').trim();
    }, [animation.from, animation.to, animation.in]);

    React.useLayoutEffect(() => {
        if (show) {
            setRender(true);
            setEnter(false);
            const id = requestAnimationFrame(() => setEnter(true));
            return () => cancelAnimationFrame(id);
        }

        setEnter(false);
    }, [show]);

    const handleTransitionEnd = React.useCallback(() => {
        if (!show) setRender(false);
    }, [show]);

    if (!render) return null;

    return React.cloneElement(children, {
        onTransitionEnd: handleTransitionEnd,
        style: {
        ...(children.props.style ?? {}),
        ...(enter ? animation.to : animation.from),
        transition: transition,
        },
    });
});