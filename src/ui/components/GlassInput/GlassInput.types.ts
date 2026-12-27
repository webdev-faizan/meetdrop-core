import type {
  FocusEventHandler,
  InputHTMLAttributes,
  ReactNode,
  TextareaHTMLAttributes,
} from 'react';

export type GlassInputVariant = 'text' | 'textarea' | 'select' | 'autocomplete';

export type GlassInputSize = 'large' | 'medium' | 'small';

export type GlassInputElement =
  HTMLInputElement | HTMLTextAreaElement | HTMLDivElement;

export type GlassInputType =
  'text' | 'email' | 'number' | 'password' | 'search' | 'tel' | 'url';

export interface GlassInputOption {
  label: string;
  value: string;
  description?: string;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  disabled?: boolean;
  destructive?: boolean;
}

export interface GlassInputBaseProps {
  id?: string;
  name?: string;
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  placeholder?: string;
  size?: GlassInputSize;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  clearable?: boolean;
  loading?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  className?: string;
  'aria-label'?: string;
}

interface GlassInputTextValueProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  showCount?: boolean;
}

type ManagedProps =
  keyof GlassInputBaseProps | keyof GlassInputTextValueProps | 'children';

export type GlassInputTextProps = GlassInputBaseProps &
  GlassInputTextValueProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, ManagedProps | 'type'> & {
    variant?: 'text';
    type?: GlassInputType;
    maxRows?: undefined;
  };

export type GlassInputTextareaProps = GlassInputBaseProps &
  GlassInputTextValueProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, ManagedProps> & {
    variant: 'textarea';
    maxRows?: number;
  };

interface GlassInputOptionsProps extends GlassInputBaseProps {
  variant: 'select' | 'autocomplete';
  options: GlassInputOption[];
  renderValue?: (selected: GlassInputOption[]) => string;
  filterOptions?:
    | false
    | ((options: GlassInputOption[], query: string) => GlassInputOption[]);
  onSearch?: (query: string) => void;
  onOpen?: () => void;
  onClose?: () => void;
  onFocus?: FocusEventHandler<HTMLElement>;
  onBlur?: FocusEventHandler<HTMLElement>;
  loadingText?: ReactNode;
  emptyText?: ReactNode;
  panelMaxHeight?: number;
}

export interface GlassInputSingleSelectProps extends GlassInputOptionsProps {
  multiple?: false;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string, option: GlassInputOption | null) => void;
}

export interface GlassInputMultiSelectProps extends GlassInputOptionsProps {
  multiple: true;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[], option: GlassInputOption | null) => void;
}

export type GlassInputSelectProps =
  GlassInputSingleSelectProps | GlassInputMultiSelectProps;

export type GlassInputProps =
  GlassInputTextProps | GlassInputTextareaProps | GlassInputSelectProps;
