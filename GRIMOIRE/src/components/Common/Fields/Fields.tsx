import styles from './fields.module.css';

import type { ReactNode, ComponentProps } from "react";

import { useId, useState } from 'react';

import { IconButton } from '@components/Common/IconButton/IconButton.tsx';
import * as Icons from '@components/Common/SVG/index.ts';


export type FieldLabelProps = {
    label: ReactNode,
    required?: boolean,
    htmlfor: string
}

export function LabelField(props: FieldLabelProps) {
    return (
        <>
            <label id={props.htmlfor}>{props.label}{(props.required) && ' *'}</label>
        </>
    )
}


type TextFieldProps = Omit<FieldLabelProps, 'htmlfor'> & {
    inputProps?: ComponentProps<'input'>,
    textareaProps?: ComponentProps<'textarea'> & {expandle?: Boolean},
    onTextChange?(value: string) : void,
    role: 'input' | 'area',
    isCollapse?: boolean
}

export function TextField({ label, role, isCollapse, required, onTextChange, inputProps, textareaProps }: TextFieldProps) {
    const id = useId();
    const [isCollapsed, setIsCollapsed] = useState<Boolean>(true);

    return (
        <div className={styles.field}>
            <div className={styles.label}>
                <LabelField htmlfor={id} label={label} required={required} />
                {(isCollapse) && 
                <IconButton 
                    className={(!isCollapsed) ? styles.active : ''}
                    onClick={() => setIsCollapsed(prev => !prev)}
                ><Icons.Collapse /></IconButton>
                }
            </div>
            {(role === 'input' && (!isCollapsed || !isCollapse)) ? 
            <input
                type='text'
                id={id}
                required={required} 
                placeholder={((inputProps?.placeholder) ? inputProps.placeholder : label?.toString()) + '...'}
                onChange={e => {
                    onTextChange?.(e.target.value)
                    inputProps?.onChange?.(e)
                }}
                {...inputProps}
            ></input> 
            : (role === 'area' && (!isCollapsed || !isCollapse)) ?
            <textarea
                id={id}
                required={required} 
                placeholder={((textareaProps?.placeholder) ? textareaProps.placeholder : label?.toString()) + '...'}
                onChange={e => {
                    onTextChange?.(e.target.value)
                    textareaProps?.onChange?.(e)
                }}
                {...textareaProps}
            ></textarea>
            : null
            }
        </div>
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