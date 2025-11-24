import '../fields.css'

import type { ComponentProps, Ref } from 'react';
import type { FieldLabelProps } from '@components/field/labelfield/Label-field'; 

import { useId } from 'react';
import { LabelField } from '@components/field/labelfield/Label-field';

type TextFieldProps = ComponentProps<'input'> & Omit<FieldLabelProps, 'htmlfor'> & {
    ref?: Ref<HTMLInputElement>,
    onTextChange?(value: string) : void,
}

export function TextField({label, required, placeholder, ref, onTextChange, onChange, ...rest}: TextFieldProps) {
    const id = useId();

    return (
        <div className='field'>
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