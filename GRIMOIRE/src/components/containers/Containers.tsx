import './containers.css'

import type { ComponentProps } from 'react';

type ContainerProps = ComponentProps<'div'> & {
    direction: 'row' | 'column';
    theme?: 'dark-2' | 'dark-1' | 'bright-1' | 'bright-2';
    children?: React.ReactNode;
}

export function Container({ direction, theme = 'dark-2', className = '', children, ...other }: ContainerProps) {

    const classes = ['container', direction, theme, className].join(' ').trim();

    return (
        <>
            <div className={classes} {...other}>
                {children}
            </div>
        </>
    )
}

type ContainerPartProps = ComponentProps<'div'> & {
    direction: 'row' | 'column';
    children?: React.ReactNode;
}

export function ContainerPart({ direction, className = '', children, ...other}: ContainerPartProps) {

    const classes = ['container-part', direction, className].join(' ').trim();

    return (
        <>
            <div className={classes} {...other}>
                {children}
            </div>
        </>
    )

}