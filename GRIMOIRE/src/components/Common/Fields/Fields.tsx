import styles from './fields.module.css';

import type { ReactNode, ComponentProps, Ref } from "react";

import { useId } from 'react';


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


type TextFieldProps = ComponentProps<'input'> & Omit<FieldLabelProps, 'htmlfor'> & {
    ref?: Ref<HTMLInputElement>,
    onTextChange?(value: string) : void,
}

export function TextField({label, required, placeholder, ref, onTextChange, onChange, ...rest}: TextFieldProps) {
    const id = useId();

    return (
        <div className={styles.field}>
            <LabelField htmlfor={id} label={label} required={required} /> 
            <input
                type='text'
                id={id}
                required={required} 
                placeholder={((placeholder) ? placeholder : label?.toString()) + '...'}
                ref={ref}
                onChange={e => {
                    onTextChange?.(e.target.value)
                    onChange?.(e)
                }}
                {...rest}
            ></input>
        </div>
    )
}


type AreaFieldProps = ComponentProps<'textarea'> & Omit<FieldLabelProps, 'htmlfor'> & {
    ref?: Ref<HTMLTextAreaElement>,
    onTextChange?(value: string): void,
}

export function AreaField({label, required, placeholder, ref, onTextChange, onChange, ...rest}: AreaFieldProps) {
    const id = useId();

    return (
        <div className={styles.field}>
            <LabelField htmlfor={id} label={label} required={required} /> 
            <textarea
                id={id}
                required={required} 
                placeholder={((placeholder) ? placeholder : label?.toString()) + '...'}
                ref={ref}
                onChange={e => {
                    onTextChange?.(e.target.value)
                    onChange?.(e)
                }}
                {...rest}
            ></textarea>
        </div>
    )
}