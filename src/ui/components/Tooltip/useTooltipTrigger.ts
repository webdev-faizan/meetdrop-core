import { useEffect, useRef } from 'react';

const WARM_TIME = 300;

let lastClosedAt = 0;
let closeActive: (() => void) | null = null;

interface TriggerOptions {
  anchor: HTMLElement | null;
  open: boolean;
  enabled: boolean;
  openDelay: number;
  closeDelay: number;
  touchDelay: number;
  touchCloseDelay: number;
  openOnHover: boolean;
  openOnFocus: boolean;
  openOnTouch: boolean;
  onChange: (open: boolean) => void;
}

export function useTooltipTrigger({
  anchor,
  open,
  enabled,
  openDelay,
  closeDelay,
  touchDelay,
  touchCloseDelay,
  openOnHover,
  openOnFocus,
  openOnTouch,
  onChange,
}: TriggerOptions) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  });

  const schedule = (next: boolean, delay: number) => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => onChangeRef.current(next), delay);
  };

  useEffect(() => {
    if (!anchor || !enabled) return;

    let longPressed = false;

    const change = (next: boolean, delay = 0) => {
      clearTimeout(timerRef.current);
      if (delay) {
        timerRef.current = setTimeout(() => onChangeRef.current(next), delay);
      } else {
        onChangeRef.current(next);
      }
    };

    const handlePointerEnter = (event: PointerEvent) => {
      if (!openOnHover || event.pointerType === 'touch') return;
      const isWarm =
        closeActive !== null || Date.now() - lastClosedAt < WARM_TIME;
      change(true, isWarm ? 0 : openDelay);
    };

    const handlePointerLeave = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      change(false, closeDelay);
    };

    const handlePointerDown = (event: PointerEvent) => {
      longPressed = false;

      if (event.pointerType !== 'touch') {
        change(false);
        return;
      }

      if (!openOnTouch) return;
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        longPressed = true;
        onChangeRef.current(true);
      }, touchDelay);
    };

    const handlePointerEnd = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') return;
      if (longPressed) change(false, touchCloseDelay);
      else clearTimeout(timerRef.current);
    };

    const handleClick = (event: Event) => {
      if (!longPressed) return;
      longPressed = false;
      event.preventDefault();
      event.stopPropagation();
    };

    const handleContextMenu = (event: Event) => {
      if (longPressed) event.preventDefault();
    };

    const handleFocus = () => {
      if (openOnFocus && anchor.matches(':focus-visible')) change(true);
    };

    const handleBlur = () => change(false);

    anchor.addEventListener('pointerenter', handlePointerEnter);
    anchor.addEventListener('pointerleave', handlePointerLeave);
    anchor.addEventListener('pointerdown', handlePointerDown);
    anchor.addEventListener('pointerup', handlePointerEnd);
    anchor.addEventListener('pointercancel', handlePointerEnd);
    anchor.addEventListener('click', handleClick, true);
    anchor.addEventListener('contextmenu', handleContextMenu);
    anchor.addEventListener('focusin', handleFocus);
    anchor.addEventListener('focusout', handleBlur);

    return () => {
      clearTimeout(timerRef.current);
      anchor.removeEventListener('pointerenter', handlePointerEnter);
      anchor.removeEventListener('pointerleave', handlePointerLeave);
      anchor.removeEventListener('pointerdown', handlePointerDown);
      anchor.removeEventListener('pointerup', handlePointerEnd);
      anchor.removeEventListener('pointercancel', handlePointerEnd);
      anchor.removeEventListener('click', handleClick, true);
      anchor.removeEventListener('contextmenu', handleContextMenu);
      anchor.removeEventListener('focusin', handleFocus);
      anchor.removeEventListener('focusout', handleBlur);
    };
  }, [
    anchor,
    enabled,
    openDelay,
    closeDelay,
    touchDelay,
    touchCloseDelay,
    openOnHover,
    openOnFocus,
    openOnTouch,
  ]);

  useEffect(() => {
    if (!open) return;

    const close = () => {
      clearTimeout(timerRef.current);
      onChangeRef.current(false);
    };

    closeActive?.();
    closeActive = close;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };

    const handleScroll = (event: Event) => {
      if (event.target instanceof Node && event.target.contains(anchor)) {
        close();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScroll, true);

    return () => {
      lastClosedAt = Date.now();
      if (closeActive === close) closeActive = null;
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [open, anchor]);

  return {
    keepOpen: () => clearTimeout(timerRef.current),
    leave: () => schedule(false, closeDelay),
  };
}
