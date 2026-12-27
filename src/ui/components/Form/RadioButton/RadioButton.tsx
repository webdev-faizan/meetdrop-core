import { forwardRef, useContext, useId } from 'react';
import { ChoiceField, getChoiceAria } from '../Choice';
import type { RadioButtonProps } from './RadioButton.types';
import { RadioGroupContext } from './RadioGroupContext';
import styles from './RadioButton.module.css';

export const RadioButton = forwardRef<HTMLInputElement, RadioButtonProps>(
  (
    {
      id,
      value,
      label,
      description,
      error,
      size,
      card,
      controlSide,
      className,
      disabled,
      onChange,
      'aria-describedby': describedBy,
      ...rest
    },
    ref,
  ) => {
    const group = useContext(RadioGroupContext);
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const isDisabled = disabled || group?.disabled;
    const finalSize = size ?? group?.size ?? 'medium';

    const groupProps = group && {
      name: group.name,
      checked: group.value === value,
      required: group.required,
    };

    return (
      <ChoiceField
        id={inputId}
        label={label}
        description={description}
        error={error}
        card={card ?? group?.card}
        controlSide={controlSide ?? group?.controlSide}
        disabled={isDisabled}
        className={className}
      >
        <span className={`${styles.control} ${styles[finalSize]}`}>
          <input
            {...rest}
            {...groupProps}
            {...getChoiceAria(
              inputId,
              { label, description, error },
              describedBy,
            )}
            ref={ref}
            id={inputId}
            type="radio"
            value={value}
            className={`${styles.input} ${
              error || group?.invalid ? styles.invalid : ''
            }`}
            disabled={isDisabled}
            onChange={event => {
              onChange?.(event);
              group?.onSelect(value);
            }}
          />
        </span>
      </ChoiceField>
    );
  },
);

RadioButton.displayName = 'RadioButton';
