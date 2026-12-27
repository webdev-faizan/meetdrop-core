import type { InputHTMLAttributes } from 'react';
import type { ChoiceProps } from '../Choice';

export interface CheckboxProps
  extends
    ChoiceProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, keyof ChoiceProps | 'type'> {
  indeterminate?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}
