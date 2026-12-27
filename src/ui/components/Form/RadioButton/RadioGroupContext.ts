import { createContext } from 'react';
import type { RadioGroupProps } from './RadioButton.types';

interface RadioGroupContextValue extends Pick<
  RadioGroupProps,
  'size' | 'card' | 'controlSide' | 'disabled' | 'required'
> {
  name: string;
  value: string;
  invalid: boolean;
  onSelect: (value: string) => void;
}

export const RadioGroupContext = createContext<RadioGroupContextValue | null>(
  null,
);
