import { useId } from "react";
import { type UseFormRegister } from "react-hook-form";

export type CheckboxProps = {
    label: React.ReactNode;
    isChecked?: boolean;
    className?: string;
    required?: boolean;
    register?: UseFormRegister<any>;
    Labelregister?: string;
};

const Checkbox = function ({ label, isChecked = false, className, required, register, Labelregister }: CheckboxProps) {
    const id = useId();
    return (
        <div className={`checkbox ${className ?? ""}`}>
            <input
                type="checkbox"
                id={id}
                defaultChecked={isChecked}
                {...(register && Labelregister ? register(Labelregister, { required }) : {})}
            />
            <label htmlFor={id}>{label} {required ? <span>*</span> : ""}</label>
        </div>
    );
};

export default Checkbox;