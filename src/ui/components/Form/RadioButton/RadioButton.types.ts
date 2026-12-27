import type { InputHTMLAttributes, ReactNode } from 'react';
import type { ChoiceProps, ChoiceSize } from '../Choice';

export interface RadioButtonProps
  extends
    ChoiceProps,
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      keyof ChoiceProps | 'type' | 'value'
    > {
  value: string;
}

export interface RadioOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps {
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  options?: RadioOption[];
  children?: ReactNode;
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: 'vertical' | 'horizontal';
  size?: ChoiceSize;
  card?: boolean;
  controlSide?: 'start' | 'end';
  disabled?: boolean;
  required?: boolean;
  className?: string;
  'aria-label'?: string;
}
