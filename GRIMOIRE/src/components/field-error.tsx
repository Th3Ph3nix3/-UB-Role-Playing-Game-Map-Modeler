export type FieldErrorProps = {
    message?: string;
    visible?: boolean;
};

export const FieldError = function ({ message, visible }: FieldErrorProps) {
    return (
        <>
            <p className="error-field" style={{ color: "red" }}>
                {visible ? "Erreur : " : ""}
                {visible ? message : ""}
            </p>
        </>
    );
};
