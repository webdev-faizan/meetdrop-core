import type { ReactNode } from 'react';
import styles from './ChoiceField.module.css';

export type ChoiceSize = 'medium' | 'small';

export interface ChoiceProps {
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  size?: ChoiceSize;
  card?: boolean;
  controlSide?: 'start' | 'end';
  className?: string;
}

interface ChoiceFieldProps extends ChoiceProps {
  id: string;
  disabled?: boolean;
  children: ReactNode;
}

export const getChoiceAria = (
  id: string,
  { label, description, error }: ChoiceProps,
  describedBy?: string,
) => ({
  'aria-labelledby': label ? `${id}-label` : undefined,
  'aria-invalid': error ? (true as const) : undefined,
  'aria-describedby':
    [
      describedBy,
      description && `${id}-description`,
      error && error !== true && `${id}-error`,
    ]
      .filter(Boolean)
      .join(' ') || undefined,
});

export const ChoiceField = ({
  id,
  label,
  description,
  error,
  card,
  controlSide = 'start',
  disabled,
  className,
  children,
}: ChoiceFieldProps) => {
  const errorText = error === true ? undefined : error;
  const hasDetails = Boolean(description || errorText);

  const classNames = [
    styles.field,
    card && styles.card,
    hasDetails && styles.withDetails,
    controlSide === 'end' && styles.controlEnd,
    disabled && styles.disabled,
    !label && !hasDetails && styles.controlOnly,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label className={classNames}>
      {children}
      {(label || hasDetails) && (
        <span className={styles.text}>
          {label && (
            <span id={`${id}-label`} className={styles.label}>
              {label}
            </span>
          )}
          {description && (
            <span id={`${id}-description`} className={styles.description}>
              {description}
            </span>
          )}
          {errorText && (
            <span id={`${id}-error`} className={styles.error} role="alert">
              {errorText}
            </span>
          )}
        </span>
      )}
    </label>
  );
};
