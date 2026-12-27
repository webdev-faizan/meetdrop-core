import {
  useCallback,
  useEffect,
  useSyncExternalStore,
  type CSSProperties,
} from 'react';
import { createPortal } from 'react-dom';
import type { ToastItem, ToastPosition } from './GlassToast.types';
import { getToasts, subscribe, toast } from './toastStore';
import { ToastRow } from './ToastRow';
import { useOpenDialog } from './useOpenDialog';
import styles from './GlassToast.module.css';

export interface ToasterProps {
  position?: ToastPosition;
  limit?: number;
  offset?: number;
  label?: string;
}

const NO_TOASTS: ToastItem[] = [];

export const Toaster = ({
  position = 'bottom',
  limit = 3,
  offset = 16,
  label = 'Notifications',
}: ToasterProps) => {
  const toasts = useSyncExternalStore(subscribe, getToasts, () => NO_TOASTS);
  const dialog = useOpenDialog(toasts.length > 0);

  useEffect(() => {
    const active = toasts.filter(item => !item.closing);
    if (active.length > limit) toast.dismiss(active[0]?.id);
  }, [toasts, limit]);

  const showOnTop = useCallback((element: HTMLElement | null) => {
    if (typeof element?.showPopover !== 'function') return;
    element.setAttribute('popover', 'manual');
    element.showPopover();
  }, []);

  if (!toasts.length) return null;

  const [vertical, horizontal = 'center'] = position.split('-');

  const list = (
    <section
      ref={showOnTop}
      aria-label={label}
      className={`${styles.toaster} ${styles[`${vertical}`]} ${styles[horizontal]}`}
      style={{ '--toast-offset': `${offset}px` } as CSSProperties}
    >
      {toasts.map(item => (
        <ToastRow key={item.id} item={item} />
      ))}
    </section>
  );

  return dialog ? createPortal(list, dialog) : list;
};
