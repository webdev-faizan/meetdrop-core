import { useId } from 'react';
import { useControllableValue } from '../../GlassInput/useControllableValue';
import { RadioButton } from './RadioButton';
import type { RadioGroupProps } from './RadioButton.types';
import { RadioGroupContext } from './RadioGroupContext';
import styles from './RadioButton.module.css';

export const RadioGroup = ({
  label,
  helperText,
  error,
  options = [],
  children,
  name,
  value: valueProp,
  defaultValue = '',
  onValueChange,
  orientation = 'vertical',
  size,
  card,
  controlSide,
  disabled,
  required,
  className,
  'aria-label': ariaLabel,
}: RadioGroupProps) => {
  const id = useId();
  const [value, setValue] = useControllableValue(valueProp, defaultValue);
  const errorText = error === true ? undefined : error;
  const message = errorText || helperText;

  return (
    <RadioGroupContext.Provider
      value={{
        name: name ?? id,
        value,
        invalid: Boolean(error),
        size,
        card,
        controlSide,
        disabled,
        required,
        onSelect: next => {
          setValue(next);
          onValueChange?.(next);
        },
      }}
    >
      <div
        role="radiogroup"
        aria-label={ariaLabel}
        aria-labelledby={label && !ariaLabel ? `${id}-label` : undefined}
        aria-describedby={message ? `${id}-message` : undefined}
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        aria-disabled={disabled || undefined}
        className={[styles.group, className].filter(Boolean).join(' ')}
      >
        {label && (
          <span id={`${id}-label`} className={styles.groupLabel}>
            {label}
            {required && <span aria-hidden> *</span>}
          </span>
        )}
        <div className={`${styles.options} ${styles[orientation]}`}>
          {options.map(option => (
            <RadioButton key={option.value} {...option} />
          ))}
          {children}
        </div>
        {message && (
          <span
            id={`${id}-message`}
            role={errorText ? 'alert' : undefined}
            className={`${styles.message} ${errorText ? styles.errorText : ''}`}
          >
            {message}
          </span>
        )}
      </div>
    </RadioGroupContext.Provider>
  );
};
