import { useLayoutEffect, type RefObject } from 'react';
import type { GlassPopoverAlign, GlassPopoverSide } from './GlassPopover.types';

interface PositionOptions {
  open: boolean;
  getAnchor: () => Element | null;
  panelRef: RefObject<HTMLElement | null>;
  side: GlassPopoverSide;
  align: GlassPopoverAlign;
  offset: number;
  screenMargin: number;
  matchWidth: boolean;
  maxHeight?: number;
}

const OPPOSITE = {
  top: 'bottom',
  bottom: 'top',
  left: 'right',
  right: 'left',
} as const;

const ORIGIN = { start: '0%', center: '50%', end: '100%' } as const;

const alignTo = (
  align: GlassPopoverAlign,
  start: number,
  anchorSize: number,
  panelSize: number,
) => {
  if (align === 'center') return start + anchorSize / 2 - panelSize / 2;
  if (align === 'end') return start + anchorSize - panelSize;
  return start;
};

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(value, max));

export function usePopoverPosition({
  open,
  getAnchor,
  panelRef,
  side,
  align,
  offset,
  screenMargin,
  matchWidth,
  maxHeight = Infinity,
}: PositionOptions) {
  useLayoutEffect(() => {
    const panel = panelRef.current;
    const anchor = getAnchor();
    if (!open || !panel || !anchor) return;

    if (typeof panel.showPopover === 'function') {
      panel.setAttribute('popover', 'manual');
      panel.showPopover();
    }

    const place = () => {
      const rect = anchor.getBoundingClientRect();
      const screenWidth = document.documentElement.clientWidth;
      const screenHeight = document.documentElement.clientHeight;

      panel.style.minWidth = matchWidth ? `${rect.width}px` : '';
      panel.style.maxWidth = `${screenWidth - screenMargin * 2}px`;

      const width = panel.offsetWidth;
      const borders = panel.offsetHeight - panel.clientHeight;
      const height = Math.min(panel.scrollHeight + borders, maxHeight);

      const space = {
        top: rect.top - offset - screenMargin,
        bottom: screenHeight - rect.bottom - offset - screenMargin,
        left: rect.left - offset - screenMargin,
        right: screenWidth - rect.right - offset - screenMargin,
      };

      const opposite = OPPOSITE[side];
      const isVertical = side === 'top' || side === 'bottom';
      const needed = isVertical ? height : width;
      const finalSide =
        space[side] < needed && space[opposite] > space[side] ? opposite : side;

      const heightLimit = Math.min(
        maxHeight,
        isVertical ? space[finalSide] : screenHeight - screenMargin * 2,
      );
      const finalHeight = Math.min(height, heightLimit);

      const wanted = {
        top: {
          x: alignTo(align, rect.left, rect.width, width),
          y: rect.top - offset - finalHeight,
        },
        bottom: {
          x: alignTo(align, rect.left, rect.width, width),
          y: rect.bottom + offset,
        },
        left: {
          x: rect.left - offset - width,
          y: alignTo(align, rect.top, rect.height, finalHeight),
        },
        right: {
          x: rect.right + offset,
          y: alignTo(align, rect.top, rect.height, finalHeight),
        },
      }[finalSide];

      const left = clamp(
        wanted.x,
        screenMargin,
        Math.max(screenMargin, screenWidth - screenMargin - width),
      );
      const top = clamp(
        wanted.y,
        screenMargin,
        Math.max(screenMargin, screenHeight - screenMargin - finalHeight),
      );

      panel.style.left = `${left}px`;
      panel.style.top = `${top}px`;
      panel.style.maxHeight = `${Math.max(heightLimit, 0)}px`;
      panel.dataset.side = finalSide;
      panel.style.transformOrigin = {
        top: `${ORIGIN[align]} 100%`,
        bottom: `${ORIGIN[align]} 0%`,
        left: `100% ${ORIGIN[align]}`,
        right: `0% ${ORIGIN[align]}`,
      }[finalSide];
    };

    place();

    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(place);
    observer?.observe(panel);
    observer?.observe(anchor);

    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [
    open,
    getAnchor,
    panelRef,
    side,
    align,
    offset,
    screenMargin,
    matchWidth,
    maxHeight,
  ]);
}
