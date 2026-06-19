import styles from './labelFrame.module.css';

import type { ComponentProps, ReactNode } from 'react';

import { useState } from 'react';

import { Animate } from '../Animation/Animate.tsx';
import { IconButton } from '@components/Common/IconButton/IconButton.tsx';
import * as Icons from '@components/Common/SVG/index.ts';

type FieldLabelProps = Omit<ComponentProps<'div'>, 'className'> & {
    label: string,
    required?: boolean,
    isCollapsable?: boolean,
    titleClass?: string,
    frameClass?: string,
    useBaseStyle?: boolean,
    children?: ReactNode,
}

/**
 * Create a frame constitued of a label and frame containing the children
 * @param label string to use as the label
 * @param required add a star at the end of the label to indicate it's required
 * @param isCollapsable boolean indicating if the frame is collapsable
 * @param titleClass className given to the div framing the label (and button if collapsable)
 * @param frameClass className given to the div framing the children 
 */
export function LabelFrame({ label, required, isCollapsable = false, titleClass, frameClass, useBaseStyle = true, children, ...remain }: FieldLabelProps) {

    // State to manage the collapsed state
    const [isCollapsed, setIsCollapsed] = useState<boolean>(true);

    const titleFrameClass = [
        useBaseStyle ? styles.title : null,
        titleClass,
    ].join(" ").trim();

    return (
        <div className={ styles.LabelFrame }>
            <div className={ titleFrameClass } { ...remain }>
                <label>{ label }{ (required) && ' *' }</label>
                {(isCollapsable) && 
                <IconButton 
                    className={ (!isCollapsed) ? styles.active : '' }
                    onClick={ () => setIsCollapsed(prev => !prev) }
                >
                    <Icons.Collapse />
                </IconButton>
                }
            </div>
            {(isCollapsable) ?
            <Animate 
                show={ !isCollapsed }
                animation={{
                    from: { gridTemplateRows: '0fr' },
                    to: { gridTemplateRows: '1fr' },
                    in: '500ms'
                }}
            >
                <div style={{ display: 'grid' }}>
                <div style={{ overflow: 'hidden' }} className={ frameClass ?? '' }>
                {children}
                </div>
                </div>
            </Animate>
            : 
            <div style={{ overflow: 'hidden' }} className={ frameClass ?? '' }>
                {children}
            </div> 
            }
        </div>
    )
}