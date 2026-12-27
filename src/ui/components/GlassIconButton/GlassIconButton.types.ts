import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react';

export type GlassIconButtonVariant =
  'glass' | 'contained' | 'outline' | 'text' | 'warning' | 'destructive';

export type GlassIconButtonSize = 'large' | 'medium' | 'small' | 'extrasmall';

export type GlassIconButtonTooltipSide = 'top' | 'bottom' | 'left' | 'right';

interface GlassIconButtonBaseProps {
  label: string;
  children: ReactNode;
  variant?: GlassIconButtonVariant;
  size?: GlassIconButtonSize;
  selected?: boolean;
  selectedIcon?: ReactNode;
  loading?: boolean;
  disabled?: boolean;
  badge?: number | boolean;
  badgeMax?: number;
  badgeLabel?: string;
  tooltip?: string | false;
  tooltipSide?: GlassIconButtonTooltipSide;
}

type ManagedProps = keyof GlassIconButtonBaseProps | 'aria-label';

export type GlassIconButtonAsButtonProps = GlassIconButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, ManagedProps> & {
    href?: undefined;
  };

export type GlassIconButtonAsLinkProps = GlassIconButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, ManagedProps> & {
    href: string;
  };

export type GlassIconButtonProps =
  GlassIconButtonAsButtonProps | GlassIconButtonAsLinkProps;
