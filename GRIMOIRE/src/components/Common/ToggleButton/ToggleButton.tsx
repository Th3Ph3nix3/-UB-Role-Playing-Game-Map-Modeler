import styles from './toggleButton.module.css';

import type { ComponentProps } from "react";

type ToggleButtonProps = ComponentProps<'div'> & {
    onCheckedChange?(state: boolean): void,
};

export function ToggleButton({className, onCheckedChange, ...remain}: ToggleButtonProps) {

    className = [styles.toggleButton, className].join(' ').trim();

    return (
        <div 
            className={className}
            {...remain}
        >
            <input
                onChange={(e) => onCheckedChange?.(e.currentTarget.checked)}
                type='checkbox'
            />
            <span></span>
        </div>
    )
}