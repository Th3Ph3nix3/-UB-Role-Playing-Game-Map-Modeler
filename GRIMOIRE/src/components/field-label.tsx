import type { ReactNode } from "react";

export type FieldLabelProps = {
  label: ReactNode;
  required?: boolean;
  htmlFor: string;
};

export function FieldLabel({ label, required, htmlFor }: FieldLabelProps) {
  return (
    <label htmlFor={htmlFor}
    >
      {required && <span style={{ color: "red" }}>* </span>}
      {label}
    </label>
  );
}
