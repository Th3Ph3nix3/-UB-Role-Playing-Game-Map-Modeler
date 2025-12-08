import type { ReactNode } from "react";

export type FieldErrorProps = {
    children: ReactNode;
};

export function FieldError({ children }: FieldErrorProps) {
    if (!children) return null;
    
    return (
        <p style={{
            color: '#d32f2f',
            fontSize: '14px',
            marginTop: '5px',
            marginBottom: '0'
        }}>
            {children}
        </p>
    );
}
