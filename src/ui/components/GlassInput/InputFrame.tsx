import type { MouseEventHandler, ReactNode, Ref } from 'react';
import { LoaderCircle, X } from 'lucide-react';
import type { GlassInputBaseProps } from './GlassInput.types';
import styles from './GlassInput.module.css';

export const getFieldIds = (id: string) => ({
  label: `${id}-label`,
  message: `${id}-message`,
  list: `${id}-list`,
});

interface InputFrameProps extends GlassInputBaseProps {
  controlId: string;
  fieldRef?: Ref<HTMLDivElement>;
  multiline?: boolean;
  open?: boolean;
  pointer?: boolean;
  counter?: string;
  indicator?: ReactNode;
  onClear?: () => void;
  onLabelClick?: () => void;
  onFieldClick?: MouseEventHandler<HTMLDivElement>;
  children: ReactNode;
}

export const InputFrame = ({
  controlId,
  label,
  helperText,
  error,
  size = 'large',
  startIcon,
  endIcon,
  loading,
  disabled,
  required,
  className,
  fieldRef,
  multiline,
  open,
  pointer,
  counter,
  indicator,
  onClear,
  onLabelClick,
  onFieldClick,
  children,
}: InputFrameProps) => {
  const ids = getFieldIds(controlId);
  const errorText = typeof error === 'boolean' ? undefined : error;
  const message = errorText || helperText;

  const fieldClassNames = [
    styles.field,
    styles[size],
    multiline && styles.multiline,
    open && styles.open,
    pointer && styles.pointer,
    error && styles.invalid,
    disabled && styles.disabled,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={[styles.root, className].filter(Boolean).join(' ')}>
      {label && (
        <label
          id={ids.label}
          className={styles.label}
          htmlFor={onLabelClick ? undefined : controlId}
          onClick={onLabelClick}
        >
          {label}
          {required && <span aria-hidden> *</span>}
        </label>
      )}

      <div
        ref={fieldRef}
        className={fieldClassNames}
        onClick={onFieldClick}
        onMouseDown={event => {
          const target = event.target as HTMLElement;
          if (!target.closest('input, textarea')) event.preventDefault();
        }}
      >
        {startIcon && <span className={styles.icon}>{startIcon}</span>}
        {children}
        {onClear && (
          <button
            type="button"
            className={styles.clear}
            aria-label="Clear"
            onClick={event => {
              event.stopPropagation();
              onClear();
            }}
          >
            <X size={16} aria-hidden />
          </button>
        )}
        {endIcon && <span className={styles.icon}>{endIcon}</span>}
        {loading ? (
          <LoaderCircle className={styles.spinner} size={20} aria-hidden />
        ) : (
          indicator
        )}
      </div>

      {(message || counter) && (
        <div className={styles.footer}>
          {message && (
            <span
              id={ids.message}
              className={errorText ? styles.errorText : undefined}
              role={errorText ? 'alert' : undefined}
            >
              {message}
            </span>
          )}
          {counter && <span className={styles.counter}>{counter}</span>}
        </div>
      )}
    </div>
  );
};
