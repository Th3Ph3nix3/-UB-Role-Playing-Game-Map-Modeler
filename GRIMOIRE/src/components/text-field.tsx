import { useId } from 'react';

import FieldLabel from "./field-label";
import type { FielLabelProps } from "./field-label";

export type TextFieldProps = {
    initialValue?: string,
    placeholder?: string,
    onChange?: (value: string) => void,
} & Omit<FielLabelProps, 'htmlFor'>;

const TextField = function (textFieldProps : TextFieldProps) {

    const id = useId();

    return <>
        <div>
            <FieldLabel htmlFor={id} label={textFieldProps.label} required={textFieldProps.required} />
        </div>
        <input
            id={id}
            type="text"
            defaultValue={textFieldProps.initialValue}
            placeholder={textFieldProps.placeholder}
            required={textFieldProps.required}
            onChange={e => textFieldProps.onChange?.(e.target.value)}
        />
    </>;
}

export default TextField
