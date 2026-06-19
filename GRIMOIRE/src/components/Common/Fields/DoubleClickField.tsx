import React from 'react';

type DoubleClickFieldProps = React.ComponentProps<'span'> & {
    title: string | null,
    placeholder?: string,
    onTextChange: (text: string) => void,
}

export default function DoubleClickField({ title, placeholder, onTextChange, ...remain }: DoubleClickFieldProps) {

    const [isSpan, setIsSpan] = React.useState<boolean>(true);

    return (
        <span { ...remain }>
            {isSpan ?
                <span
                    onDoubleClick={ () => setIsSpan(prev => !prev) }
                >{ title }</span>
            :
                <input 
                    value={ title }
                    placeholder={ placeholder }
                    onChange={ e => onTextChange(e.target.value) }
                    autoFocus
                />
            }
        </span>
    )
}