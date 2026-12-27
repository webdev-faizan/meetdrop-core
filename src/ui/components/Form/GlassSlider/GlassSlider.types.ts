import type { InputHTMLAttributes, ReactNode } from 'react';

type ManagedProps =
  | 'children'
  | 'defaultValue'
  | 'max'
  | 'min'
  | 'size'
  | 'step'
  | 'type'
  | 'value';

export interface GlassSliderProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  ManagedProps
> {
  label?: ReactNode;
  helperText?: ReactNode;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onValueChange?: (value: number) => void;
  onValueCommit?: (value: number) => void;
  formatValue?: (value: number) => string;
  showValue?: boolean;
  showLimits?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  card?: boolean;
}
