import type { ReactNode } from 'react';

export type ToastTone = 'success' | 'error' | 'warning' | 'info' | 'loading';

export interface ToastAction {
  label: string;
  onAction: () => unknown;
  keepOpen?: boolean;
}

export interface GlassToastProps {
  tone?: ToastTone;
  title: ReactNode;
  message?: ReactNode;
  icon?: ReactNode;
  action?: ToastAction;
  progress?: number;
  closable?: boolean;
  closeLabel?: string;
  onClose?: () => void;
  className?: string;
}

export interface ToastOptions extends Pick<
  GlassToastProps,
  'message' | 'icon' | 'action' | 'progress' | 'closable' | 'closeLabel'
> {
  id?: string;
  duration?: number;
  onClose?: () => void;
}

export interface ToastItem extends ToastOptions {
  id: string;
  tone: ToastTone;
  title: ReactNode;
  revision: number;
  closing: boolean;
}

export type ToastPosition =
  'top' | 'top-left' | 'top-right' | 'bottom' | 'bottom-left' | 'bottom-right';
