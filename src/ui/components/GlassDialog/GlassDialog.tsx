import { useId, useRef, type SyntheticEvent } from 'react';
import { X } from 'lucide-react';
import { GlassIconButton } from '../GlassIconButton';
import type { GlassDialogProps, GlassDialogReason } from './GlassDialog.types';
import { useDialogElement } from './useDialogElement';
import styles from './GlassDialog.module.css';

const OPEN_LAYER = '[popover]:not([role="tooltip"]), [data-glass-popover]';

export const GlassDialog = ({
  open,
  onOpenChange,
  title,
  icon,
  heading,
  description,
  children,
  footer,
  size = 'medium',
  position = 'sheet',
  showHeader = true,
  showClose = true,
  closeLabel = 'Close',
  closeOnOutside = true,
  closeOnEscape = true,
  busy = false,
  initialFocusRef,
  role = 'dialog',
  className,
}: GlassDialogProps) => {
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pressedOutsideRef = useRef(false);

  const mounted = useDialogElement(
    open,
    dialogRef,
    () =>
      initialFocusRef?.current ??
      panelRef.current?.querySelector<HTMLElement>('[data-autofocus]') ??
      panelRef.current,
  );

  if (!mounted) return null;

  const requestClose = (reason: GlassDialogReason) => {
    if (open && !busy) onOpenChange(false, reason);
  };

  const hasOpenLayer = () =>
    Boolean(panelRef.current?.querySelector(OPEN_LAYER));

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    if (event.target !== event.currentTarget) return;
    event.preventDefault();
    if (closeOnEscape && !hasOpenLayer()) requestClose('escape');
  };

  return (
    <dialog
      ref={dialogRef}
      role={role}
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-description` : undefined}
      aria-busy={busy || undefined}
      data-closing={!open || undefined}
      className={`${styles.dialog} ${styles[position]}`}
      onCancel={handleCancel}
      onKeyDown={event => {
        if (event.key !== 'Escape' || event.defaultPrevented) return;
        if (hasOpenLayer()) return;
        event.preventDefault();
        if (closeOnEscape) requestClose('escape');
      }}
      onPointerDown={event => {
        pressedOutsideRef.current =
          event.target === event.currentTarget && !hasOpenLayer();
      }}
      onMouseDown={event => {
        if (event.target === event.currentTarget) event.preventDefault();
      }}
      onClick={event => {
        event.stopPropagation();
        const isOutside =
          pressedOutsideRef.current && event.target === event.currentTarget;
        pressedOutsideRef.current = false;
        if (isOutside && closeOnOutside) requestClose('outside');
      }}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className={[styles.panel, styles[size], className]
          .filter(Boolean)
          .join(' ')}
      >
        {showHeader && (
          <header className={styles.header}>
            {showClose && (
              <GlassIconButton
                label={closeLabel}
                tooltip={false}
                disabled={busy}
                onClick={() => requestClose('close')}
              >
                <X />
              </GlassIconButton>
            )}
            <h2 id={`${id}-title`} className={styles.title}>
              {title}
            </h2>
          </header>
        )}

        <div className={styles.body}>
          {(icon || heading || description || !showHeader) && (
            <div
              className={icon || showHeader ? styles.centered : styles.plain}
            >
              {icon}
              {!showHeader && (
                <h2
                  id={`${id}-title`}
                  className={icon ? styles.heading : styles.plainTitle}
                >
                  {title}
                </h2>
              )}
              {heading && <h3 className={styles.heading}>{heading}</h3>}
              {description && (
                <div id={`${id}-description`} className={styles.description}>
                  {description}
                </div>
              )}
            </div>
          )}
          {children}
        </div>

        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </dialog>
  );
};
