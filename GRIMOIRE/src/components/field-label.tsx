export type FielLabelProps={
    label : string
    required? : boolean
    htmlFor? : string
}

const FieldLabel = function(labelProps : FielLabelProps) {
    return <label htmlFor={labelProps.htmlFor}>{labelProps.label}{labelProps.required && <span style={{color: 'red'}}> *</span>}</label>
}

export default FieldLabel;
