import type { ReactNode } from "react"

export type FieldLabelProps = {
    label: ReactNode,
    required?: boolean,
    htmlfor: string
}

export function LabelField(props: FieldLabelProps) {
    return (
        <>
            <label id={props.htmlfor}>{props.label}{(props.required) && <span style={{color: 'var(--bright1-color)'}}> *</span>}</label>
        </>
    )
}