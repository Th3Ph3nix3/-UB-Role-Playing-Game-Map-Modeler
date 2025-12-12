import { useId } from 'react';
import type { UseFormRegister, Path } from "react-hook-form";
import FieldLabel from "./field-label";
import type { FieldLabelProps } from "./field-label";
import { FieldError } from "./field-error";
import type { FieldErrorProps } from "./field-error";

export type TextFieldProps<TFieldValues extends Record<string, any> = any>= {
    Labelregister: Path<TFieldValues>;
    initialValue?: string;
    placeholder?: string;
    register: UseFormRegister<TFieldValues>;
    erreur?: FieldErrorProps;
} & Omit<FieldLabelProps, "htmlFor">;

const TextField = function ({ label, register, required, initialValue, placeholder, Labelregister, erreur }: TextFieldProps) {

    const id = useId();

    return (
        <div>
            <div>
                <FieldLabel htmlFor={id} label={label} required={required} />
            </div>
            <input
                id={id}
                type="text"
                defaultValue={initialValue}
                placeholder={placeholder}
                {...register(Labelregister)}
            />
            <FieldError message={erreur?.message} visible={erreur?.visible} />
        </div>
    );
};

export default TextField
