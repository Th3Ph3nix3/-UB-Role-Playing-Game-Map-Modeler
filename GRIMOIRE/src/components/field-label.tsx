export type FieldLabelProps={
    label : React.ReactNode
    required? : boolean
    htmlFor? : string
}

const FieldLabel = function(labelProps : FieldLabelProps) {
    return <label htmlFor={labelProps.htmlFor}>{labelProps.label}{labelProps.required && <span style={{color: 'red'}}>*</span>}</label>
}

export default FieldLabel;
