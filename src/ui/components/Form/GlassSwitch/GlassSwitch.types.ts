import type { InputHTMLAttributes } from 'react';
import type { ChoiceProps } from '../Choice';

export interface GlassSwitchProps
  extends
    ChoiceProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, keyof ChoiceProps | 'type'> {
  loading?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}
