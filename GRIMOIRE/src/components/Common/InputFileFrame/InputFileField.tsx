import styles from './inputFileField.module.css';

import React from 'react';

import * as Icons from '@components/Common/SVG/index.ts';

type InputFileFieldProps = Omit<React.ComponentProps<'input'>, 'ref' | 'type' | 'accept'> & {
    onFileChange?: (file: FileList | null) => void,
}

export function InputFileField({ onFileChange, onChange, className, ...remain }: InputFileFieldProps) {

    const inputRef = React.useRef<HTMLInputElement>(null);

    return (
        <>
        <button
            className={className}
            onClick={() => inputRef.current?.click()}
        >
            <Icons.Add></Icons.Add>
        </button>
        <input 
            ref={inputRef}
            type="file" 
            accept="image/jpeg,image/png,image/gif,image/webp"
            onChange={ e => {
                onFileChange?.(e.target.files ? e.target.files : null);
                onChange?.(e);
            }}
            className={styles.inputFile}
            {...remain}
        />
        </>
    )
}