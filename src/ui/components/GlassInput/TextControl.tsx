import {
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  type ForwardedRef,
  type InputHTMLAttributes,
  type Ref,
  type TextareaHTMLAttributes,
} from 'react';
import type {
  GlassInputElement,
  GlassInputTextareaProps,
  GlassInputTextProps,
} from './GlassInput.types';
import { getFieldIds, InputFrame } from './InputFrame';
import { useControllableValue } from './useControllableValue';
import styles from './GlassInput.module.css';

type TextControlProps = (GlassInputTextProps | GlassInputTextareaProps) & {
  controlRef: ForwardedRef<GlassInputElement>;
};

type TextElement = HTMLInputElement | HTMLTextAreaElement;

export const TextControl = ({ controlRef, ...props }: TextControlProps) => {
  const {
    variant,
    maxRows = 8,
    id,
    label,
    helperText,
    error,
    size,
    startIcon,
    endIcon,
    clearable,
    loading,
    className,
    value: valueProp,
    defaultValue,
    onValueChange,
    showCount,
    ...rest
  } = props;

  const generatedId = useId();
  const controlId = id ?? generatedId;
  const elementRef = useRef<TextElement | null>(null);
  const [value, setValue] = useControllableValue(valueProp, defaultValue ?? '');

  useImperativeHandle(controlRef, () => elementRef.current as TextElement, []);

  const isTextarea = variant === 'textarea';

  useLayoutEffect(() => {
    const element = elementRef.current;
    if (!element || !isTextarea) return;

    element.style.height = 'auto';

    const lineHeight = parseFloat(getComputedStyle(element).lineHeight);
    if (!lineHeight) return;

    const limit = lineHeight * maxRows;
    element.style.height = `${Math.min(element.scrollHeight, limit)}px`;
    element.style.overflowY = element.scrollHeight > limit ? 'auto' : 'hidden';
  }, [value, isTextarea, maxRows]);

  const updateValue = (next: string) => {
    setValue(next);
    onValueChange?.(next);
  };

  const { disabled, readOnly, required, maxLength } = rest;
  const canClear = clearable && value && !disabled && !readOnly;
  const hasMessage = Boolean(helperText || (error && error !== true));

  let counter: string | undefined;
  if (showCount) {
    counter = maxLength ? `${value.length}/${maxLength}` : `${value.length}`;
  }

  const sharedProps = {
    id: controlId,
    value,
    className: styles.control,
    'aria-invalid': error ? true : undefined,
    'aria-busy': loading || undefined,
    'aria-describedby':
      [rest['aria-describedby'], hasMessage && getFieldIds(controlId).message]
        .filter(Boolean)
        .join(' ') || undefined,
  };

  let control;

  if (isTextarea) {
    const {
      rows = 3,
      onChange,
      ...textareaProps
    } = rest as TextareaHTMLAttributes<HTMLTextAreaElement>;

    control = (
      <textarea
        {...textareaProps}
        {...sharedProps}
        ref={elementRef as Ref<HTMLTextAreaElement>}
        rows={rows}
        onChange={event => {
          updateValue(event.target.value);
          onChange?.(event);
        }}
      />
    );
  } else {
    const {
      type = 'text',
      onChange,
      ...inputProps
    } = rest as InputHTMLAttributes<HTMLInputElement>;

    control = (
      <input
        {...inputProps}
        {...sharedProps}
        ref={elementRef as Ref<HTMLInputElement>}
        type={type}
        onChange={event => {
          updateValue(event.target.value);
          onChange?.(event);
        }}
      />
    );
  }

  return (
    <InputFrame
      controlId={controlId}
      label={label}
      helperText={helperText}
      error={error}
      size={size}
      startIcon={startIcon}
      endIcon={endIcon}
      loading={loading}
      disabled={disabled}
      required={required}
      className={className}
      multiline={isTextarea}
      counter={counter}
      onClear={
        canClear
          ? () => {
              updateValue('');
              elementRef.current?.focus();
            }
          : undefined
      }
      onFieldClick={event => {
        if (event.target === event.currentTarget) elementRef.current?.focus();
      }}
    >
      {control}
    </InputFrame>
  );
};
