import styles from './labelFrame.module.css';

import type { ComponentProps, ReactNode } from 'react';

import { useState } from 'react';

import { Animate } from '../Animation/Animate.tsx';
import { IconButton } from '@components/Common/IconButton/IconButton.tsx';
import * as Icons from '@components/Common/SVG/index.ts';

type FieldLabelProps = Omit<ComponentProps<'label'>, 'className'> & {
    label: string,
    required?: boolean,
    isCollapsable?: boolean,
    titleClass?: string,
    frameClass?: string,
    children?: ReactNode,
}

export function LabelFrame({ label, required, isCollapsable = false, titleClass, frameClass, children, ...remain }: FieldLabelProps) {

    const [isCollapsed, setIsCollapsed] = useState<boolean>(true);

    return (
        <div className={[styles.LabelFrame].join(' ').trim()}>
            <div className={styles.title}>
                <label className={titleClass ?? ''} {...remain}>{label}{(required) && ' *'}</label>
                {(isCollapsable) && 
                <IconButton 
                    className={(!isCollapsed) ? styles.active : ''}
                    onClick={() => setIsCollapsed(prev => !prev)}
                ><Icons.Collapse /></IconButton>
                }
            </div>
            {(isCollapsable) ?
            <Animate 
                show={!isCollapsed}
                animation={{
                    from: { gridTemplateRows: '0fr' },
                    to: { gridTemplateRows: '1fr' },
                    in: '500ms'
                }}
                unmountOnExit={false}
            >
                <div style={{ display: 'grid' }}>
                <div style={{ overflow: 'hidden' }} className={frameClass ?? ''}>
                {children}
                </div>
                </div>
            </Animate>
            : 
            <div style={{ overflow: 'hidden' }} className={frameClass ?? ''}>
                {children}
            </div> 
            }
        </div>
    )
}