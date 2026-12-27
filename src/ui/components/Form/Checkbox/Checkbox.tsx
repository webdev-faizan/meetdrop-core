import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
} from 'react';
import { Check, Minus } from 'lucide-react';
import { ChoiceField, getChoiceAria } from '../Choice';
import type { CheckboxProps } from './Checkbox.types';
import styles from './Checkbox.module.css';

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      id,
      label,
      description,
      error,
      size = 'medium',
      card,
      controlSide,
      className,
      indeterminate = false,
      disabled,
      onChange,
      onCheckedChange,
      'aria-describedby': describedBy,
      ...rest
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const inputRef = useRef<HTMLInputElement>(null);

    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement, []);

    useEffect(() => {
      if (inputRef.current) inputRef.current.indeterminate = indeterminate;
    }, [indeterminate, rest.checked]);

    return (
      <ChoiceField
        id={inputId}
        label={label}
        description={description}
        error={error}
        card={card}
        controlSide={controlSide}
        disabled={disabled}
        className={className}
      >
        <span className={`${styles.control} ${styles[size]}`}>
          <input
            {...rest}
            {...getChoiceAria(
              inputId,
              { label, description, error },
              describedBy,
            )}
            ref={inputRef}
            id={inputId}
            type="checkbox"
            className={styles.input}
            disabled={disabled}
            onChange={event => {
              onChange?.(event);
              onCheckedChange?.(event.target.checked);
            }}
          />
          <Check className={styles.check} strokeWidth={3} aria-hidden />
          <Minus className={styles.minus} strokeWidth={3} aria-hidden />
        </span>
      </ChoiceField>
    );
  },
);

Checkbox.displayName = 'Checkbox';
