import styles from './fields.module.css';

import type { ComponentProps } from "react";

type TextFieldProps = {
    onTextChange?(value: string) : void
}

type TextInputFieldProps = TextFieldProps & ComponentProps<'input'>;

export function TextInputField({ required, className='', onTextChange, onChange, ...remain }: TextInputFieldProps) {

    className = [styles.textField, className].join(' ').trim();

    return (
    
        <input
            type='text'
            className={className}
            required={required} 
            onChange={e => {
                onTextChange?.(e.target.value)
                onChange?.(e)
            }}
            {...remain}
        ></input>
    )
}


type TextAreaFieldProps = TextFieldProps & ComponentProps<'textarea'>;

export function TextAreaField({ required, className='', style, onTextChange, onChange, onWheel, ...remain }: TextAreaFieldProps) {

    className = [styles.textField, className].join(' ').trim();

    const mergedStyle: React.CSSProperties = { ...(style as React.CSSProperties ?? {}), overflowY: 'auto' };

    function handleWheel(e: React.WheelEvent<HTMLTextAreaElement>) {
        const el = e.currentTarget;
        const delta = e.deltaY;
        const atTop = el.scrollTop === 0;
        const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;

        // If the textarea can scroll in the wheel direction, stop propagation so the parent doesn't capture it
        if ((delta < 0 && !atTop) || (delta > 0 && !atBottom)) {
            e.stopPropagation();
        }

        onWheel?.(e);
    }

    return (
        <textarea
            className={ className }
            required={ required }
            onChange={ e => {
                onTextChange?.(e.target.value)
                onChange?.(e)
            }}
            onWheel={ handleWheel }
            style={ mergedStyle }
            { ...remain }
        ></textarea>
    )
}


// import { useRef } from 'react';

// export function GrowArea ({ onInput, ...remain }: ComponentProps<'textarea'>) {
//     const parentNodeRef = useRef<HTMLDivElement>(null)

//     return (
//         <div ref={parentNodeRef} className={styles.growArea}>
//             <textarea
//                 onInput={(e) => {
//                     onInput?.(e);
                    
//                     if (!parentNodeRef.current) return;
//                     parentNodeRef.current.dataset.replicatedValue = e.currentTarget.value;
//                 }}
//                 {...remain}
//             ></textarea>
//         </div>
//     )
// }