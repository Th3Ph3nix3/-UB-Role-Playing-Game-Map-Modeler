import styles from './pickers.module.css';

import type { ComponentProps, ComponentType, MouseEvent } from 'react';

import { useRef } from 'react';

function deactivateAll(div: HTMLDivElement) {
  for (const btn of div.querySelectorAll('button')) {
    btn.classList.remove(styles.active);
  }
}

type PickerProps = ComponentProps<'div'> & {
  defaultActiveValue: string,
  onClick?(e: MouseEvent<HTMLButtonElement>): void,
};

type IconPickerProps = PickerProps & {
  icons: { id: string, SVG: ComponentType<any> }[],
  PickIcon?(id: string): void,
}

export function IconPicker({ defaultActiveValue, className, icons, onClick, PickIcon, children, ...remain }: IconPickerProps) {
  const divRef = useRef(null);
  className = [styles.choosebox, className].join(' ').trim();

  return (
    <div
    ref={divRef}
    className={className}
    {...remain}>
      {children}
      {icons.map(({ id, SVG: SVG }) => (
        <button
        key={id} 
        id={id}
        className={(id === defaultActiveValue) ? styles.active : ''}
        onClick={(e) => {
          onClick?.(e);
          PickIcon?.(e.currentTarget.id);

          if (divRef.current)
            deactivateAll(divRef.current);

          e.currentTarget.classList.add(styles.active);
        }}>
            <SVG />
        </button>
      ))}
    </div>
  );
}

type ColorpickerProps = PickerProps & {
  colors: string[],
  PickColor?(color: string): void
}

export function ColorPicker({ defaultActiveValue, colors, className, onClick, PickColor, children, ...remain }: ColorpickerProps) {
  const divRef = useRef(null);
  className = [styles.choosebox, className].join(' ').trim();

  return (
    <div
    ref={divRef}
    className={className}
    {...remain}>
      {children}
      {colors.map(c => (
        <button
          key={c}
          className={(c === defaultActiveValue) ? styles.active : ''}
          style={{ backgroundColor: c }}
          onClick={(e) => {
            onClick?.(e);
            PickColor?.(c);

            if (divRef.current)
              deactivateAll(divRef.current);
            
            e.currentTarget.classList.add(styles.active);
          }}
        />
      ))}
    </div>
  );
}