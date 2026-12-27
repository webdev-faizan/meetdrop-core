import { useId, type CSSProperties, type ReactNode } from 'react';
import { useControllableValue } from '../GlassInput/useControllableValue';
import styles from './SegmentedControl.module.css';

export interface SegmentedOption {
  value: string;
  label: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
  'aria-label'?: string;
}

export interface SegmentedControlProps {
  options: SegmentedOption[];
  label?: ReactNode;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  size?: 'medium' | 'small';
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
}

export const SegmentedControl = ({
  options,
  label,
  value: valueProp,
  defaultValue,
  onValueChange,
  name,
  size = 'medium',
  disabled = false,
  className,
  'aria-label': ariaLabel,
}: SegmentedControlProps) => {
  const id = useId();
  const [value, setValue] = useControllableValue(
    valueProp,
    defaultValue ?? options[0]?.value ?? '',
  );
  const selectedIndex = options.findIndex(option => option.value === value);

  return (
    <div className={[styles.root, className].filter(Boolean).join(' ')}>
      {label && (
        <span id={`${id}-label`} className={styles.label}>
          {label}
        </span>
      )}
      <div
        role="radiogroup"
        aria-label={ariaLabel}
        aria-labelledby={label && !ariaLabel ? `${id}-label` : undefined}
        aria-disabled={disabled || undefined}
        className={[styles.track, styles[size], disabled && styles.disabled]
          .filter(Boolean)
          .join(' ')}
        style={
          {
            '--segment-count': options.length,
            '--segment-index': Math.max(selectedIndex, 0),
          } as CSSProperties
        }
      >
        {selectedIndex !== -1 && <span className={styles.thumb} aria-hidden />}
        {options.map(option => (
          <label
            key={option.value}
            className={[
              styles.segment,
              option.value === value && styles.selected,
              option.disabled && styles.segmentDisabled,
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <input
              type="radio"
              name={name ?? id}
              value={option.value}
              checked={option.value === value}
              disabled={disabled || option.disabled}
              aria-label={option['aria-label']}
              className={styles.input}
              onChange={() => {
                setValue(option.value);
                onValueChange?.(option.value);
              }}
            />
            {option.icon}
            {option.label && (
              <span className={styles.text}>{option.label}</span>
            )}
          </label>
        ))}
      </div>
    </div>
  );
};
