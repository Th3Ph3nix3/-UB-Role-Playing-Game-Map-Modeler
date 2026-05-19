import styles from './cursorTooltip.module.css';

import type { TooltipState } from '@hooks/Maps/useCursorTooltip';

import { Animate } from '@components/Common/Animation/Animate';

type CursorTooltipProps = {
    tooltip: TooltipState,
    show: boolean,
    addedClass?: string,
}

export function CursorTooltip({ tooltip, show, addedClass }: CursorTooltipProps) {

    const tooltipClassName = [
        styles.tooltip,
        addedClass,
    ].join(' ').trim();

    return (
        <Animate
                show={ show && tooltip.visible }
                animation={ { from: { opacity: 0 }, to: { opacity: 1 }, in: '150ms' } }
        >
            <div
                className={ tooltipClassName }
                style={{ left: tooltip.x, top: tooltip.y }}
            >
                {tooltip.text}
            </div>
        </Animate>
    )
}