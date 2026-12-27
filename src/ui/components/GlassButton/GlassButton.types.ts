import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

export type GlassButtonVariant =
  | 'contained'
  | 'glass'
  | 'outline'
  | 'text'
  | 'link'
  | 'warning'
  | 'destructive';

export type GlassButtonSize = 'large' | 'medium' | 'small' | 'extrasmall';

export type GlassButtonSeverity = 'default' | 'success';

interface GlassButtonBaseProps {
  variant?: GlassButtonVariant;
  size?: GlassButtonSize;
  severity?: GlassButtonSeverity;
  loading?: boolean;
  selected?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  successLabel?: string;
  successDuration?: number;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  children?: ReactNode;
}

export type GlassButtonAsButtonProps = GlassButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof GlassButtonBaseProps> & {
    href?: undefined;
  };

export type GlassButtonAsLinkProps = GlassButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof GlassButtonBaseProps> & {
    href: string;
  };

export type GlassButtonProps = GlassButtonAsButtonProps | GlassButtonAsLinkProps;
