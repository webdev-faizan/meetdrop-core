import * as react from 'react';
import { ButtonHTMLAttributes, ReactNode, Ref } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    fullWidth?: boolean;
    loading?: boolean;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    ref?: Ref<HTMLButtonElement>;
}
declare const Button: ({ variant, size, fullWidth, loading, startIcon, endIcon, disabled, className, children, type, ref, ...rest }: ButtonProps) => react.JSX.Element;

export { Button };
export type { ButtonProps, ButtonSize, ButtonVariant };
