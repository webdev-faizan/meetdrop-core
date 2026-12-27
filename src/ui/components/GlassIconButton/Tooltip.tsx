import { useLayoutEffect, useRef, type RefObject } from 'react';
import type { GlassIconButtonTooltipSide } from './GlassIconButton.types';
import styles from './GlassIconButton.module.css';

const GAP = 8;
const SCREEN_EDGE = 8;

interface TooltipProps {
  id: string;
  text: string;
  side: GlassIconButtonTooltipSide;
  hidden: boolean;
  anchorRef: RefObject<HTMLElement | null>;
}

const clamp = (value: number, max: number) =>
  Math.max(SCREEN_EDGE, Math.min(value, max - SCREEN_EDGE));

export const Tooltip = ({
  id,
  text,
  side,
  hidden,
  anchorRef,
}: TooltipProps) => {
  const tooltipRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const tooltip = tooltipRef.current;
    const anchor = anchorRef.current;
    if (!tooltip || !anchor) return;

    tooltip.setAttribute('popover', 'manual');
    tooltip.showPopover?.();

    const rect = anchor.getBoundingClientRect();
    const width = tooltip.offsetWidth;
    const height = tooltip.offsetHeight;
    const screenWidth = document.documentElement.clientWidth;
    const screenHeight = document.documentElement.clientHeight;

    const positions = {
      top: rect.top - GAP - height,
      bottom: rect.bottom + GAP,
      left: rect.left - GAP - width,
      right: rect.right + GAP,
    };
    const fits = {
      top: positions.top >= SCREEN_EDGE,
      bottom: positions.bottom + height <= screenHeight - SCREEN_EDGE,
      left: positions.left >= SCREEN_EDGE,
      right: positions.right + width <= screenWidth - SCREEN_EDGE,
    };
    const opposite = {
      top: 'bottom',
      bottom: 'top',
      left: 'right',
      right: 'left',
    } as const;

    const flipped = opposite[side];
    const finalSide = !fits[side] && fits[flipped] ? flipped : side;
    const isVertical = finalSide === 'top' || finalSide === 'bottom';

    const left = isVertical
      ? rect.left + rect.width / 2 - width / 2
      : positions[finalSide];
    const top = isVertical
      ? positions[finalSide]
      : rect.top + rect.height / 2 - height / 2;

    tooltip.style.left = `${clamp(left, screenWidth - width)}px`;
    tooltip.style.top = `${clamp(top, screenHeight - height)}px`;
  }, [anchorRef, side, text]);

  return (
    <span
      ref={tooltipRef}
      id={id}
      role="tooltip"
      aria-hidden={hidden || undefined}
      className={styles.tooltip}
    >
      {text}
    </span>
  );
};
