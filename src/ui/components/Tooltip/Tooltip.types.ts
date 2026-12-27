import type { AriaAttributes, ReactElement, ReactNode } from 'react';

export type TooltipSide = 'top' | 'bottom' | 'left' | 'right';

export type TooltipAlign = 'start' | 'center' | 'end';

export interface TooltipProps extends AriaAttributes {
  content: ReactNode;
  children: ReactElement;
  side?: TooltipSide;
  align?: TooltipAlign;
  arrow?: boolean;
  offset?: number;
  maxWidth?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  openDelay?: number;
  closeDelay?: number;
  touchDelay?: number;
  touchCloseDelay?: number;
  openOnHover?: boolean;
  openOnFocus?: boolean;
  openOnTouch?: boolean;
  hoverable?: boolean;
  asLabel?: boolean;
  disabled?: boolean;
  className?: string;
}
