import { useId, useState } from "react";

export type CheckboxProps = {
  label: React.ReactNode;
  isChecked: boolean;
  className?: string;
};

const Checkbox = function (checkboxProps: CheckboxProps) {
  const [isChecked, setIsChecked] = useState(checkboxProps.isChecked);
  const id = useId();

  return (
    <div className={`checkbox ${checkboxProps.className ?? ""}`}>
      <input
        type="checkbox"
        id={id}
        checked={isChecked}
        onClick={() => setIsChecked(!isChecked)}
      />
      <label htmlFor={id}>{checkboxProps.label}</label>
    </div>
  );
};

export default Checkbox;
