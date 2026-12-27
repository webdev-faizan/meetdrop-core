import { forwardRef, useId } from 'react';
import { LoaderCircle } from 'lucide-react';
import { ChoiceField, getChoiceAria } from '../Choice';
import type { GlassSwitchProps } from './GlassSwitch.types';
import styles from './GlassSwitch.module.css';

export const GlassSwitch = forwardRef<HTMLInputElement, GlassSwitchProps>(
  (
    {
      id,
      label,
      description,
      error,
      size = 'medium',
      card,
      controlSide = 'end',
      className,
      loading = false,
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

    return (
      <ChoiceField
        id={inputId}
        label={label}
        description={description}
        error={error}
        card={card}
        controlSide={label ? controlSide : 'start'}
        disabled={disabled}
        className={className}
      >
        <span
          className={[styles.control, styles[size], loading && styles.loading]
            .filter(Boolean)
            .join(' ')}
        >
          <input
            {...rest}
            {...getChoiceAria(
              inputId,
              { label, description, error },
              describedBy,
            )}
            ref={ref}
            id={inputId}
            type="checkbox"
            role="switch"
            className={styles.input}
            disabled={disabled || loading}
            aria-busy={loading || undefined}
            onChange={event => {
              onChange?.(event);
              onCheckedChange?.(event.target.checked);
            }}
          />
          <span className={styles.thumb} aria-hidden>
            {loading && <LoaderCircle className={styles.spinner} />}
          </span>
        </span>
      </ChoiceField>
    );
  },
);

GlassSwitch.displayName = 'GlassSwitch';
