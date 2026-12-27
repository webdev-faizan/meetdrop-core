import { useState, type ReactNode } from 'react';
import {
  CircleAlert,
  CircleCheck,
  Info,
  LoaderCircle,
  TriangleAlert,
  X,
} from 'lucide-react';
import { GlassButton } from '../GlassButton';
import { GlassIconButton } from '../GlassIconButton';
import type { GlassToastProps, ToastTone } from './GlassToast.types';
import styles from './GlassToast.module.css';

const ICONS: Record<ToastTone, ReactNode> = {
  success: <CircleCheck />,
  error: <CircleAlert />,
  warning: <TriangleAlert />,
  info: <Info />,
  loading: <LoaderCircle className={styles.spinner} />,
};

export const GlassToast = ({
  tone = 'info',
  title,
  message,
  icon = ICONS[tone],
  action,
  progress,
  closable = true,
  closeLabel = 'Close notification',
  onClose,
  className,
}: GlassToastProps) => {
  const [isPending, setIsPending] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  const runAction = async () => {
    if (!action) return;
    setHasFailed(false);
    setIsPending(true);
    try {
      await action.onAction();
      if (!action.keepOpen) onClose?.();
    } catch {
      setHasFailed(true);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div
      className={[styles.toast, styles[tone], className]
        .filter(Boolean)
        .join(' ')}
    >
      {icon && (
        <span className={styles.icon} aria-hidden>
          {icon}
        </span>
      )}

      <div className={styles.text}>
        <span className={styles.title}>{title}</span>
        {message && <span className={styles.message}>{message}</span>}
        {hasFailed && (
          <span className={styles.failed} role="alert">
            That didn’t work. Try again.
          </span>
        )}
        {progress !== undefined && (
          <progress
            className={styles.progress}
            max={100}
            value={progress}
            aria-label={typeof title === 'string' ? title : 'Progress'}
          />
        )}
      </div>

      {action && (
        <GlassButton
          variant="outline"
          size="small"
          className={styles.action}
          loading={isPending}
          onClick={runAction}
        >
          {action.label}
        </GlassButton>
      )}

      {closable && (
        <GlassIconButton
          variant="text"
          size="extrasmall"
          label={closeLabel}
          tooltip={false}
          className={styles.close}
          onClick={onClose}
        >
          <X />
        </GlassIconButton>
      )}
    </div>
  );
};
