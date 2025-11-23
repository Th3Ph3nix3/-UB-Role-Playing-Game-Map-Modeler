import { useId, forwardRef, useState, type Ref, type ComponentProps } from "react";
import { FieldLabel, type FieldLabelProps } from "./field-label";
import { FieldError } from "./field-error";

export type TextFieldProps = Omit<FieldLabelProps, "htmlFor">
    & ComponentProps<'input'>
    & {
        ref?: Ref<HTMLInputElement>;
        onTextChange?: (value: string) => void;
        showToggle?: boolean;
        error?: string; // Nouveau : message d'erreur optionnel
    };


export const TextField = forwardRef(
    function TextField({ label, required, placeholder, onTextChange, error, showToggle, type = "text", ...rest }: TextFieldProps, ref: Ref<HTMLInputElement>) {
        const id = useId();
        const [isVisible, setIsVisible] = useState(false);
        
        const inputType = showToggle ? (isVisible ? "text" : "password") : type;
        return (
            <div style={{ width: '100%' }}>
                <FieldLabel label={label} required={required} htmlFor={id} />
                <div>
                    <input 
                        id={id}
                        ref={ref}
                        type={inputType}
                        placeholder={placeholder ?? ""}
                        onChange={(e) => {
                            onTextChange?.(e.target.value);
                            rest.onChange?.(e);
                        }}
                        {...rest}
                    />
                    {showToggle && (
                        <button
                            type="button"
                            onClick={() => setIsVisible(!isVisible)}
                        >
                            {isVisible ? '👁️' : '👁️‍🗨️'}
                        </button>
                    )}
                </div>
                <FieldError>{error}</FieldError>
            </div>
        );
    }
);