import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  type CSSProperties,
} from 'react';
import { useControllableValue } from '../../GlassInput/useControllableValue';
import type { GlassSliderProps } from './GlassSlider.types';
import styles from './GlassSlider.module.css';

export const GlassSlider = forwardRef<HTMLInputElement, GlassSliderProps>(
  (
    {
      id,
      label,
      helperText,
      value: valueProp,
      defaultValue,
      min = 0,
      max = 100,
      step = 1,
      onChange,
      onValueChange,
      onValueCommit,
      formatValue = String,
      showValue = true,
      showLimits = false,
      startIcon,
      endIcon,
      card = false,
      disabled,
      className,
      style,
      'aria-describedby': describedBy,
      ...rest
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const inputRef = useRef<HTMLInputElement>(null);
    const onCommitRef = useRef(onValueCommit);
    const [value, setValue] = useControllableValue(
      valueProp,
      defaultValue ?? min,
    );

    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement, []);

    useEffect(() => {
      onCommitRef.current = onValueCommit;
    });

    useEffect(() => {
      const input = inputRef.current;
      if (!input) return;

      const commit = () => onCommitRef.current?.(input.valueAsNumber);

      input.addEventListener('change', commit);
      return () => input.removeEventListener('change', commit);
    }, []);

    const range = max - min;
    const progress =
      range > 0 ? Math.min(Math.max((value - min) / range, 0), 1) : 0;

    const classNames = [
      styles.root,
      card && styles.card,
      disabled && styles.disabled,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={classNames} style={style}>
        {label && (
          <div className={styles.header}>
            <label htmlFor={inputId} className={styles.label}>
              {label}
            </label>
            {showValue && (
              <output htmlFor={inputId} className={styles.value}>
                {formatValue(value)}
              </output>
            )}
          </div>
        )}

        <div className={styles.row}>
          {startIcon && <span className={styles.icon}>{startIcon}</span>}
          <input
            {...rest}
            ref={inputRef}
            id={inputId}
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            disabled={disabled}
            className={styles.input}
            style={{ '--slider-progress': progress } as CSSProperties}
            aria-valuetext={formatValue(value)}
            aria-describedby={
              [describedBy, helperText && `${inputId}-helper`]
                .filter(Boolean)
                .join(' ') || undefined
            }
            onChange={event => {
              const next = event.target.valueAsNumber;
              setValue(next);
              onChange?.(event);
              onValueChange?.(next);
            }}
          />
          {endIcon && <span className={styles.icon}>{endIcon}</span>}
        </div>

        {showLimits && (
          <div className={styles.limits} aria-hidden>
            <span>{formatValue(min)}</span>
            <span>{formatValue(max)}</span>
          </div>
        )}

        {helperText && (
          <span id={`${inputId}-helper`} className={styles.helper}>
            {helperText}
          </span>
        )}
      </div>
    );
  },
);

GlassSlider.displayName = 'GlassSlider';
