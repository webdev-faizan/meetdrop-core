import {
  cloneElement,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactElement,
} from 'react';
import { useControllableValue } from '../GlassInput/useControllableValue';
import type {
  GlassPopoverProps,
  GlassPopoverReason,
} from './GlassPopover.types';
import { focusFirstMenuItem, moveMenuFocus } from './menuKeyboard';
import { PopoverContext } from './PopoverContext';
import { usePopoverPosition } from './usePopoverPosition';
import styles from './GlassPopover.module.css';

export const GlassPopover = ({
  label,
  children,
  trigger,
  anchorRef,
  role = 'dialog',
  openOn = 'click',
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  side = 'bottom',
  align = 'start',
  offset = 8,
  screenMargin = 16,
  matchWidth = false,
  width,
  maxHeight,
  openDelay = 120,
  closeDelay = 200,
  autoFocus = true,
  restoreFocus = true,
  closeOnOutside = true,
  closeOnEscape = true,
  disabled = false,
  className,
}: GlassPopoverProps) => {
  const panelId = useId();
  const triggerRef = useRef<HTMLSpanElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const openedByHoverRef = useRef(false);
  const [openValue, setOpenValue] = useControllableValue(openProp, defaultOpen);
  const open = openValue && !disabled;

  const getAnchor = useCallback(
    () => anchorRef?.current ?? triggerRef.current?.firstElementChild ?? null,
    [anchorRef],
  );

  usePopoverPosition({
    open,
    getAnchor,
    panelRef,
    side,
    align,
    offset,
    screenMargin,
    matchWidth,
    maxHeight,
  });

  const changeOpen = (next: boolean, reason: GlassPopoverReason) => {
    clearTimeout(timerRef.current);
    if (next === open || disabled) return;

    const hadFocus = panelRef.current?.contains(document.activeElement);
    const returnsFocus = reason !== 'outside' && reason !== 'blur';

    setOpenValue(next);
    onOpenChange?.(next, reason);

    if (!next && restoreFocus && hadFocus && returnsFocus) {
      (getAnchor() as HTMLElement | null)?.focus({ preventScroll: true });
    }
  };

  const changeOpenRef = useRef(changeOpen);
  useEffect(() => {
    changeOpenRef.current = changeOpen;
  });

  useEffect(() => () => clearTimeout(timerRef.current), []);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!open || !panel || !autoFocus || openedByHoverRef.current) return;

    if (role === 'menu') focusFirstMenuItem(panel);
    else panel.focus({ preventScroll: true });
  }, [open, autoFocus, role]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target)) return;
      if (getAnchor()?.contains(target)) return;
      if (closeOnOutside) changeOpenRef.current(false, 'outside');
    };

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      if (!closeOnEscape) return;
      if (panelRef.current?.querySelector('[data-glass-popover]')) return;
      event.preventDefault();
      changeOpenRef.current(false, 'escape');
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, getAnchor, closeOnOutside, closeOnEscape]);

  const schedule = (next: boolean) => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(
      () => {
        if (next) openedByHoverRef.current = true;
        changeOpenRef.current(next, 'hover');
      },
      next ? openDelay : closeDelay,
    );
  };

  const handlePointerEnter = (event: ReactPointerEvent) => {
    if (openOn !== 'hover' || event.pointerType === 'touch') return;
    if (open) clearTimeout(timerRef.current);
    else schedule(true);
  };

  const handlePointerLeave = (event: ReactPointerEvent) => {
    if (openOn !== 'hover' || event.pointerType === 'touch') return;
    if (open && !openedByHoverRef.current) return;
    schedule(false);
  };

  const handleTriggerClick = () => {
    clearTimeout(timerRef.current);

    if (open && openedByHoverRef.current) {
      openedByHoverRef.current = false;
      return;
    }

    openedByHoverRef.current = false;
    changeOpen(!open, 'trigger');
  };

  const handleTriggerKeyDown = (event: KeyboardEvent) => {
    if (role !== 'menu' || event.key !== 'ArrowDown') return;
    event.preventDefault();

    if (open && panelRef.current) {
      focusFirstMenuItem(panelRef.current);
      return;
    }

    openedByHoverRef.current = false;
    changeOpen(true, 'trigger');
  };

  const handlePanelKeyDown = (event: KeyboardEvent) => {
    if (role !== 'menu' || !panelRef.current) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    if (event.key === 'Tab') {
      changeOpen(false, 'blur');
      return;
    }

    if (moveMenuFocus(panelRef.current, event.key)) event.preventDefault();
  };

  const close = () => changeOpen(false, 'select');

  return (
    <>
      {trigger && (
        <span
          ref={triggerRef}
          className={styles.trigger}
          onClick={handleTriggerClick}
          onKeyDown={handleTriggerKeyDown}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
        >
          {cloneElement(trigger as ReactElement<Record<string, unknown>>, {
            'aria-haspopup': role,
            'aria-expanded': open,
            'aria-controls': open ? panelId : undefined,
          })}
        </span>
      )}

      {open && (
        <div
          ref={panelRef}
          id={panelId}
          role={role}
          aria-label={label}
          tabIndex={-1}
          data-glass-popover
          className={[
            styles.panel,
            role === 'menu' ? styles.menu : styles.dialog,
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          style={{ width }}
          onKeyDown={handlePanelKeyDown}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          onBlur={event => {
            const next = event.relatedTarget;
            if (!next || event.currentTarget.contains(next)) return;
            if (getAnchor()?.contains(next)) return;
            changeOpen(false, 'blur');
          }}
        >
          <PopoverContext.Provider value={{ close }}>
            {typeof children === 'function' ? children({ close }) : children}
          </PopoverContext.Provider>
        </div>
      )}
    </>
  );
};
