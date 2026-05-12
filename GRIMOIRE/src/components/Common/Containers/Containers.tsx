import styles from './containers.module.css'

import type { ComponentProps } from 'react';

type ContainerProps = ComponentProps<'div'> & {
    direction?: 'row' | 'column',
    theme?: 'dark-2' | 'dark-1' | 'bright-1' | 'bright-2',
    divise?: boolean,
    children?: React.ReactNode,
}

export function Container({ direction = 'row', divise, theme = 'dark-2', className, children, ...remain }: ContainerProps) {

    const classes = [
        styles.container, 
        theme, 
        (direction === 'column') ? styles.column : styles.row, 
        (divise) && styles.divise,
        className
    ].join(' ').trim();

    return (
        <>
            <div className={classes} {...remain}>
                {children}
            </div>
        </>
    )
}


type ContainerPartProps = ComponentProps<'div'> & {
    direction?: 'row' | 'column',
    divise?: boolean,
    children?: React.ReactNode,
}

export function ContainerPart({ direction = 'row', divise, className = '', children, ...other}: ContainerPartProps) {

    const classes = [
        styles.containerpart, 
        (direction === 'column') ? styles.column : styles.row, 
        (divise) && styles.divise,
        className
    ].join(' ').trim();

    return (
        <>
            <div className={classes} {...other}>
                {children}
            </div>
        </>
    )

}