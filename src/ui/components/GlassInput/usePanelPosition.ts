import { useLayoutEffect, type RefObject } from 'react';

const GAP = 8;
const SCREEN_EDGE = 16;
const MIN_HEIGHT = 120;

export function usePanelPosition(
  open: boolean,
  anchorRef: RefObject<HTMLElement | null>,
  panelRef: RefObject<HTMLElement | null>,
  maxHeight: number,
) {
  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    const panel = panelRef.current;
    if (!open || !anchor || !panel) return;

    panel.setAttribute('popover', 'manual');
    panel.showPopover?.();

    let opensUp: boolean | undefined;

    const place = () => {
      const rect = anchor.getBoundingClientRect();
      const viewport = window.visualViewport;
      const viewTop = viewport?.offsetTop ?? 0;
      const viewBottom = viewTop + (viewport?.height ?? window.innerHeight);
      const spaceBelow = viewBottom - rect.bottom - GAP - SCREEN_EDGE;
      const spaceAbove = rect.top - viewTop - GAP - SCREEN_EDGE;
      const wanted = Math.min(panel.scrollHeight, maxHeight);

      opensUp ??= spaceBelow < wanted && spaceAbove > spaceBelow;

      const space = Math.max(opensUp ? spaceAbove : spaceBelow, MIN_HEIGHT);

      panel.style.left = `${rect.left}px`;
      panel.style.width = `${rect.width}px`;
      panel.style.maxHeight = `${Math.min(space, maxHeight)}px`;
      panel.style.top = opensUp ? 'auto' : `${rect.bottom + GAP}px`;
      panel.style.bottom = opensUp
        ? `${document.documentElement.clientHeight - rect.top + GAP}px`
        : 'auto';
    };

    place();

    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    window.visualViewport?.addEventListener('resize', place);

    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
      window.visualViewport?.removeEventListener('resize', place);
    };
  }, [open, anchorRef, panelRef, maxHeight]);
}
