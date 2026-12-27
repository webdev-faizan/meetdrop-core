import { useLayoutEffect, type RefObject } from 'react';
import type { TooltipAlign, TooltipSide } from './Tooltip.types';

const SCREEN_MARGIN = 8;
const ARROW_EDGE = 16;

const OPPOSITE = {
  top: 'bottom',
  bottom: 'top',
  left: 'right',
  right: 'left',
} as const;

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(value, Math.max(min, max)));

const alignTo = (
  align: TooltipAlign,
  start: number,
  anchorSize: number,
  size: number,
) => {
  if (align === 'start') return start;
  if (align === 'end') return start + anchorSize - size;
  return start + anchorSize / 2 - size / 2;
};

export function useTooltipPosition(
  open: boolean,
  anchor: HTMLElement | null,
  tooltipRef: RefObject<HTMLElement | null>,
  side: TooltipSide,
  align: TooltipAlign,
  offset: number,
) {
  useLayoutEffect(() => {
    const tooltip = tooltipRef.current;
    if (!open || !anchor || !tooltip) return;

    if (typeof tooltip.showPopover === 'function') {
      tooltip.setAttribute('popover', 'manual');
      tooltip.showPopover();
    }

    const place = () => {
      const rect = anchor.getBoundingClientRect();
      const width = tooltip.offsetWidth;
      const height = tooltip.offsetHeight;
      const screenWidth = document.documentElement.clientWidth;
      const screenHeight = document.documentElement.clientHeight;

      const fits = {
        top: rect.top - offset - height >= SCREEN_MARGIN,
        bottom: rect.bottom + offset + height <= screenHeight - SCREEN_MARGIN,
        left: rect.left - offset - width >= SCREEN_MARGIN,
        right: rect.right + offset + width <= screenWidth - SCREEN_MARGIN,
      };
      const opposite = OPPOSITE[side];
      const finalSide = !fits[side] && fits[opposite] ? opposite : side;
      const isVertical = finalSide === 'top' || finalSide === 'bottom';

      const outside = {
        top: rect.top - offset - height,
        bottom: rect.bottom + offset,
        left: rect.left - offset - width,
        right: rect.right + offset,
      }[finalSide];

      const left = clamp(
        isVertical ? alignTo(align, rect.left, rect.width, width) : outside,
        SCREEN_MARGIN,
        screenWidth - width - SCREEN_MARGIN,
      );
      const top = clamp(
        isVertical ? outside : alignTo(align, rect.top, rect.height, height),
        SCREEN_MARGIN,
        screenHeight - height - SCREEN_MARGIN,
      );
      const arrow = isVertical
        ? clamp(
            rect.left + rect.width / 2 - left,
            ARROW_EDGE,
            width - ARROW_EDGE,
          )
        : clamp(
            rect.top + rect.height / 2 - top,
            ARROW_EDGE,
            height - ARROW_EDGE,
          );

      tooltip.style.left = `${left}px`;
      tooltip.style.top = `${top}px`;
      tooltip.style.setProperty('--arrow-position', `${arrow}px`);
      tooltip.dataset.side = finalSide;
    };

    place();

    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(place);
    observer?.observe(tooltip);
    observer?.observe(anchor);
    window.addEventListener('resize', place);

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', place);
    };
  }, [open, anchor, tooltipRef, side, align, offset]);
}
