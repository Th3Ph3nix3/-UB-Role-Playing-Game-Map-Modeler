import { useState, useId } from 'react';
import { EyeIcon, EyeClosedIcon } from '@phosphor-icons/react/dist/ssr';

import FieldLabel from "./field-label";
import type { TextFieldProps } from "./text-field";

type PasswordInputprops = {
    visible?: boolean;
} & TextFieldProps

const PasswordInput = function (passwordInputprops: PasswordInputprops) {
    const [visible, setVisible] = useState(passwordInputprops.visible ?? false);
    const id = useId();

    return <>
        <div>
            <FieldLabel htmlFor={id} label={passwordInputprops.label} required={passwordInputprops.required} />
        </div>
        <div className="Password">
            <input
                id={id}
                type="text"
                defaultValue={passwordInputprops.initialValue}
                placeholder={passwordInputprops.placeholder}
                required={passwordInputprops.required}
                style={{
                    WebkitTextSecurity: visible ? "none" : "disc",
                    MozTextSecurity: visible ? "none" : "disc",
                } as React.CSSProperties}
            />
            <button type="button" onClick={() => setVisible(!visible)}>{visible ? <EyeIcon /> : <EyeClosedIcon />}</button>
        </div>
    </>
}

export default PasswordInput