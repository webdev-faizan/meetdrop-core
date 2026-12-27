import type { ReactNode, RefObject } from 'react';

export type GlassDialogReason =
  'close' | 'escape' | 'outside' | 'cancel' | 'confirm';

export type GlassDialogSize = 'small' | 'medium' | 'large';

export type GlassDialogStatus =
  'default' | 'success' | 'warning' | 'error' | 'loading';

export interface GlassDialogProps {
  open: boolean;
  onOpenChange: (open: boolean, reason: GlassDialogReason) => void;
  title: string;
  icon?: ReactNode;
  heading?: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  size?: GlassDialogSize;
  position?: 'sheet' | 'center';
  showHeader?: boolean;
  showClose?: boolean;
  closeLabel?: string;
  closeOnOutside?: boolean;
  closeOnEscape?: boolean;
  busy?: boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
  role?: 'dialog' | 'alertdialog';
  className?: string;
}

export interface GlassAlertProps {
  open: boolean;
  onOpenChange: (open: boolean, reason: GlassDialogReason) => void;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  status?: GlassDialogStatus;
  icon?: ReactNode;
  confirmText?: ReactNode;
  confirmIcon?: ReactNode;
  cancelText?: ReactNode;
  hideCancel?: boolean;
  destructive?: boolean;
  loading?: boolean;
  confirmDisabled?: boolean;
  closeOnOutside?: boolean;
  closeOnEscape?: boolean;
  onConfirm?: () => unknown;
  onCancel?: () => void;
  className?: string;
}

export interface ConfirmOptions extends Omit<
  GlassAlertProps,
  'open' | 'onOpenChange' | 'loading' | 'onCancel' | 'status'
> {
  status?: Exclude<GlassDialogStatus, 'loading'>;
}
