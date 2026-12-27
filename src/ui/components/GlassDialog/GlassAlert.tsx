import { useState } from 'react';
import { GlassButton } from '../GlassButton';
import { DialogIcon } from './DialogIcon';
import { GlassDialog } from './GlassDialog';
import type { GlassAlertProps, GlassDialogReason } from './GlassDialog.types';
import styles from './GlassDialog.module.css';

const isPromise = (value: unknown): value is Promise<unknown> =>
  typeof (value as Promise<unknown> | undefined)?.then === 'function';

export const GlassAlert = ({
  open,
  onOpenChange,
  title,
  description,
  children,
  status = 'default',
  icon,
  confirmText = 'OK',
  confirmIcon,
  cancelText = 'Cancel',
  hideCancel = false,
  destructive = false,
  loading = false,
  confirmDisabled = false,
  closeOnOutside = false,
  closeOnEscape = true,
  onConfirm,
  onCancel,
  className,
}: GlassAlertProps) => {
  const [isPending, setIsPending] = useState(false);
  const isWaiting = status === 'loading';
  const isBusy = loading || isPending;

  const cancel = (reason: GlassDialogReason) => {
    onCancel?.();
    onOpenChange(false, reason);
  };

  const confirm = async () => {
    const result = onConfirm?.();

    if (isPromise(result)) {
      setIsPending(true);
      try {
        await result;
      } finally {
        setIsPending(false);
      }
    }

    onOpenChange(false, 'confirm');
  };

  const alertIcon =
    icon || status !== 'default' ? (
      <DialogIcon status={icon && status === 'default' ? 'brand' : status}>
        {icon}
      </DialogIcon>
    ) : undefined;

  return (
    <GlassDialog
      open={open}
      onOpenChange={(_, reason) => cancel(reason)}
      role="alertdialog"
      position="center"
      size="small"
      showHeader={false}
      title={title}
      icon={alertIcon}
      description={description}
      busy={isBusy || isWaiting}
      closeOnOutside={closeOnOutside}
      closeOnEscape={closeOnEscape}
      className={className}
      footer={
        !isWaiting && (
          <>
            {!hideCancel && (
              <GlassButton
                variant="outline"
                className={styles.secondary}
                disabled={isBusy}
                data-autofocus={destructive || undefined}
                onClick={() => cancel('cancel')}
              >
                {cancelText}
              </GlassButton>
            )}
            <GlassButton
              variant={destructive ? 'outline' : 'contained'}
              className={
                destructive
                  ? `${styles.secondary} ${styles.destructive}`
                  : undefined
              }
              startIcon={confirmIcon}
              loading={isBusy}
              disabled={confirmDisabled}
              data-autofocus={!destructive || undefined}
              onClick={confirm}
            >
              {confirmText}
            </GlassButton>
          </>
        )
      }
    >
      {children}
    </GlassDialog>
  );
};
