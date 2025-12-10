export type FieldErrorProps = {
    message?: string;
    visible?: boolean;
};

export const FieldError = function ({ message, visible }: FieldErrorProps) {
    return (
        <>
            <p style={{ color: "red" }}>
                {visible ? "Erreur : " : ""}
                {visible ? message : ""}
            </p>
        </>
    );
};
