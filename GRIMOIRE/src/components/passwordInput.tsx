import { useState, useId } from 'react';
import { EyeIcon, EyeSlashIcon } from '@phosphor-icons/react/dist/ssr';

import FieldLabel from "./field-label";
import type { TextFieldProps } from "./text-field";
import { FieldError } from './field-error';

type PasswordInputprops = {
    MDPvisible?: boolean;
} & TextFieldProps

const PasswordInput = function ({ label, register, required, initialValue, placeholder, Labelregister, MDPvisible, erreur }: PasswordInputprops) {
    
    const [Visible, setVisible] = useState(MDPvisible ?? false);
    const id = useId();

    return <div>
        <div>
                <FieldLabel htmlFor={id} label={label} required={required} />
            </div>
        <div className="Password">
            <input
                id={id}
                type="text"
                defaultValue={initialValue}
                placeholder={placeholder}
                style={{
                    WebkitTextSecurity: Visible ? "none" : "disc",
                    MozTextSecurity: Visible ? "none" : "disc",
                } as React.CSSProperties}
                {...register(Labelregister)}
                autoComplete="off"
            />
            <button type="button" className="toggle-visibility-button" onClick={() => setVisible(!Visible)}>{Visible ? <EyeIcon size={32} weight={"fill"}/> : <EyeSlashIcon size={32} weight={"fill"}/>}</button>
        </div>
        <FieldError message={erreur?.message} visible={erreur?.visible} />
    </div>
}

export default PasswordInput