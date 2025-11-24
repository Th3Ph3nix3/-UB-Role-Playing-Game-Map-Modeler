import '../fields.css'

import type { ComponentProps, Ref } from 'react';
import type { FieldLabelProps } from '@components/field/labelfield/Label-field'; 

import { useId } from 'react';
import { LabelField } from '@components/field/labelfield/Label-field';

type AreaFieldProps = ComponentProps<'textarea'> & Omit<FieldLabelProps, 'htmlfor'> & {
    ref?: Ref<HTMLTextAreaElement>,
    onTextChange?(value: string): void,
}

export function AreaField({label, required, placeholder, ref, onTextChange, onChange, ...rest}: AreaFieldProps) {
    const id = useId();

    return (
        <div className='field'>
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