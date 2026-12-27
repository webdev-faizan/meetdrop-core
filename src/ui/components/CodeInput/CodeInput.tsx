import {
  forwardRef,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { useControllableValue } from '../GlassInput/useControllableValue';
import styles from './CodeInput.module.css';

export interface CodeInputProps {
  id?: string;
  name?: string;
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  length?: number;
  type?: 'letters' | 'numbers';
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  autoFocus?: boolean;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  'aria-label'?: string;
}

export const CodeInput = forwardRef<HTMLInputElement, CodeInputProps>(
  (
    {
      id,
      name,
      label,
      helperText,
      error,
      length = 6,
      type = 'letters',
      value: valueProp,
      defaultValue = '',
      onValueChange,
      onComplete,
      autoFocus = false,
      disabled = false,
      required = false,
      className,
      'aria-label': ariaLabel,
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const inputRef = useRef<HTMLInputElement>(null);
    const [isFocused, setIsFocused] = useState(false);
    const [value, setValue] = useControllableValue(valueProp, defaultValue);

    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement, []);

    const errorText = error === true ? undefined : error;
    const message = errorText || helperText;
    const activeIndex = isFocused ? Math.min(value.length, length - 1) : -1;

    const clean = (text: string) =>
      text
        .toUpperCase()
        .replace(type === 'numbers' ? /[^0-9]/g : /[^A-Z0-9]/g, '')
        .slice(0, length);

    const handleChange = (text: string) => {
      const next = clean(text);
      if (next === value) return;
      setValue(next);
      onValueChange?.(next);
      if (next.length === length) onComplete?.(next);
    };

    const keepCaretAtEnd = () => {
      const input = inputRef.current;
      const end = input?.value.length ?? 0;
      if (
        input &&
        (input.selectionStart !== end || input.selectionEnd !== end)
      ) {
        input.setSelectionRange(end, end);
      }
    };

    return (
      <div className={[styles.root, className].filter(Boolean).join(' ')}>
        {label && (
          <label htmlFor={inputId} className={styles.label}>
            {label}
            {required && <span aria-hidden> *</span>}
          </label>
        )}

        <div
          className={`${styles.field} ${disabled ? styles.disabled : ''}`}
          style={{ '--code-length': length } as CSSProperties}
        >
          {Array.from({ length }, (_, index) => (
            <span
              key={index}
              aria-hidden
              className={[
                styles.digit,
                error && styles.invalid,
                index === activeIndex && styles.active,
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {value[index] ??
                (index === activeIndex && <span className={styles.caret} />)}
            </span>
          ))}
          <input
            ref={inputRef}
            id={inputId}
            name={name}
            type="text"
            inputMode={type === 'numbers' ? 'numeric' : 'text'}
            autoComplete="one-time-code"
            autoCapitalize="characters"
            autoCorrect="off"
            spellCheck={false}
            autoFocus={autoFocus}
            value={value}
            disabled={disabled}
            required={required}
            aria-label={ariaLabel}
            aria-invalid={error ? true : undefined}
            aria-describedby={message ? `${inputId}-message` : undefined}
            className={styles.input}
            onChange={event => handleChange(event.target.value)}
            onSelect={keepCaretAtEnd}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
        </div>

        {message && (
          <span
            id={`${inputId}-message`}
            role={errorText ? 'alert' : undefined}
            className={`${styles.message} ${errorText ? styles.errorText : ''}`}
          >
            {message}
          </span>
        )}
      </div>
    );
  },
);

CodeInput.displayName = 'CodeInput';
