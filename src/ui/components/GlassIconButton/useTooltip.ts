import { useEffect, useState, type RefObject } from 'react';

const HOVER_DELAY = 400;

export function useTooltip(
  elementRef: RefObject<HTMLElement | null>,
  enabled: boolean,
) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || !enabled) return;

    let timer: ReturnType<typeof setTimeout> | undefined;

    const hide = () => {
      clearTimeout(timer);
      setOpen(false);
    };

    const showOnHover = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      clearTimeout(timer);
      timer = setTimeout(() => setOpen(true), HOVER_DELAY);
    };

    const showOnFocus = () => {
      if (element.matches(':focus-visible')) setOpen(true);
    };

    const hideOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') hide();
    };

    element.addEventListener('pointerenter', showOnHover);
    element.addEventListener('pointerleave', hide);
    element.addEventListener('pointerdown', hide);
    element.addEventListener('focus', showOnFocus);
    element.addEventListener('blur', hide);
    document.addEventListener('keydown', hideOnEscape);
    window.addEventListener('scroll', hide, true);

    return () => {
      element.removeEventListener('pointerenter', showOnHover);
      element.removeEventListener('pointerleave', hide);
      element.removeEventListener('pointerdown', hide);
      element.removeEventListener('focus', showOnFocus);
      element.removeEventListener('blur', hide);
      document.removeEventListener('keydown', hideOnEscape);
      window.removeEventListener('scroll', hide, true);
      hide();
    };
  }, [elementRef, enabled]);

  return open;
}
