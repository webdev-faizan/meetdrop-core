import type { ReactNode } from 'react';
import { Check, LoaderCircle, TriangleAlert, X } from 'lucide-react';
import type { GlassDialogStatus } from './GlassDialog.types';
import styles from './GlassDialog.module.css';

interface DialogIconProps {
  status?: GlassDialogStatus | 'brand';
  children?: ReactNode;
}

const STATUS_ICONS: Partial<Record<string, ReactNode>> = {
  success: <Check />,
  warning: <TriangleAlert />,
  error: <X />,
  loading: <LoaderCircle className={styles.spinner} />,
};

export const DialogIcon = ({ status = 'brand', children }: DialogIconProps) => (
  <span className={`${styles.icon} ${styles[`icon-${status}`]}`} aria-hidden>
    {children ?? STATUS_ICONS[status]}
  </span>
);
