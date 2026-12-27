import type { ReactElement, ReactNode, RefObject } from 'react';

export type GlassPopoverSide = 'top' | 'bottom' | 'left' | 'right';

export type GlassPopoverAlign = 'start' | 'center' | 'end';

export type GlassPopoverReason =
  'trigger' | 'hover' | 'escape' | 'outside' | 'blur' | 'select';

export interface GlassPopoverRenderProps {
  close: () => void;
}

export interface GlassPopoverProps {
  label: string;
  children: ReactNode | ((props: GlassPopoverRenderProps) => ReactNode);
  trigger?: ReactElement;
  anchorRef?: RefObject<HTMLElement | null>;
  role?: 'dialog' | 'menu';
  openOn?: 'click' | 'hover';
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean, reason: GlassPopoverReason) => void;
  side?: GlassPopoverSide;
  align?: GlassPopoverAlign;
  offset?: number;
  screenMargin?: number;
  matchWidth?: boolean;
  width?: number | string;
  maxHeight?: number;
  openDelay?: number;
  closeDelay?: number;
  autoFocus?: boolean;
  restoreFocus?: boolean;
  closeOnOutside?: boolean;
  closeOnEscape?: boolean;
  disabled?: boolean;
  className?: string;
}

export interface MenuItemProps {
  children: ReactNode;
  description?: ReactNode;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  selected?: boolean;
  disabled?: boolean;
  destructive?: boolean;
  keepOpen?: boolean;
  href?: string;
  target?: string;
  onSelect?: () => void;
  className?: string;
}
