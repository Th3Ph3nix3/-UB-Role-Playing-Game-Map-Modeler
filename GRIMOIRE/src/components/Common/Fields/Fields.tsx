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

export function TextAreaField({ required, className='', onTextChange, onChange, ...remain }: TextAreaFieldProps) {

    className = [styles.textField, className].join(' ').trim();

    return (
        <textarea
            className={className}
            required={required}
            onChange={e => {
                onTextChange?.(e.target.value)
                onChange?.(e)
            }}
            {...remain}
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