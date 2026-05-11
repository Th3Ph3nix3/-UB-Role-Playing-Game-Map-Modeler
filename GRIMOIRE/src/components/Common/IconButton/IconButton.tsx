import styles from './iconButton.module.css';

import type { ComponentProps } from 'react';

type IconButtonProps = ComponentProps<'button'> & {
    isSwitch?: boolean,
    switched?: boolean,
    tooltip?: string,
    theme?: 'dark-2' | 'dark-1' | 'bright-1' | 'bright-2';
    tooltipTheme?: 'dark-2' | 'dark-1' | 'bright-1' | 'bright-2',
};

export function IconButton({ isSwitch, switched, tooltip, theme, tooltipTheme, className = '', onClick, children, ...remain }: IconButtonProps) {
    const buttonClassName = [
        styles.iconbutton, 
        (theme) && theme,
        (switched) ? styles.active : '',
        className
    ].join(' ').trim();

    const tooltipClassName = [
        styles.tooltip,
        (tooltipTheme) && tooltipTheme,
    ].join(' ').trim();

    return (
        <>
        <button
            className={ buttonClassName }
            onClick={(e) => {
                onClick?.(e);
                (isSwitch) && e.currentTarget.classList.toggle(styles.active);
            }}
            {...remain}
        >
            { tooltip && <span className={ tooltipClassName }>{ tooltip }</span> }
            { children }
        </button>
        </>
    )
}