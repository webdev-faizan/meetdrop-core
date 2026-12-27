import {
  cloneElement,
  useCallback,
  useId,
  useRef,
  useState,
  version,
  type ReactElement,
  type Ref,
  type RefObject,
} from 'react';
import { useControllableValue } from '../GlassInput/useControllableValue';
import type { TooltipProps } from './Tooltip.types';
import { useTooltipPosition } from './useTooltipPosition';
import { useTooltipTrigger } from './useTooltipTrigger';
import styles from './Tooltip.module.css';

const HAS_REF_PROP = parseInt(version, 10) >= 19;

type AnchorRef = Ref<HTMLElement> | undefined;

const getChildRef = (child: ReactElement) =>
  HAS_REF_PROP
    ? (child.props as { ref?: AnchorRef }).ref
    : (child as unknown as { ref?: AnchorRef }).ref;

const assignRef = (ref: AnchorRef, node: HTMLElement | null) => {
  if (typeof ref === 'function') ref(node);
  else if (ref) (ref as RefObject<HTMLElement | null>).current = node;
};

export const Tooltip = ({
  content,
  children,
  side = 'top',
  align = 'center',
  arrow = false,
  offset = arrow ? 12 : 8,
  maxWidth = 240,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  openDelay = 400,
  closeDelay = 100,
  touchDelay = 500,
  touchCloseDelay = 1500,
  openOnHover = true,
  openOnFocus = true,
  openOnTouch = true,
  hoverable = true,
  asLabel = false,
  disabled = false,
  className,
  ...triggerProps
}: TooltipProps) => {
  const id = useId();
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [openValue, setOpenValue] = useControllableValue(openProp, defaultOpen);

  const isEmpty = content === null || content === undefined || content === '';
  const enabled = !disabled && !isEmpty && content !== false;
  const open = openValue && enabled;

  const { keepOpen, leave } = useTooltipTrigger({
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
    onChange: next => {
      if (next === open) return;
      setOpenValue(next);
      onOpenChange?.(next);
    },
  });

  useTooltipPosition(open, anchor, tooltipRef, side, align, offset);

  const childRef = getChildRef(children);
  const setAnchorRef = useCallback(
    (node: HTMLElement | null) => {
      setAnchor(node);
      assignRef(childRef, node);
    },
    [childRef],
  );

  const childProps = children.props as Record<string, unknown>;
  const describedBy = [childProps['aria-describedby'], open && !asLabel && id]
    .filter(Boolean)
    .join(' ');

  const labelProps =
    asLabel && enabled
      ? typeof content === 'string'
        ? { 'aria-label': content }
        : { 'aria-labelledby': open ? id : undefined }
      : {};

  return (
    <>
      {cloneElement(children as ReactElement<Record<string, unknown>>, {
        ...triggerProps,
        ...labelProps,
        'aria-describedby': describedBy || undefined,
        ref: setAnchorRef,
      })}

      {open && (
        <div
          ref={tooltipRef}
          id={id}
          role="tooltip"
          className={[styles.tooltip, hoverable && styles.hoverable, className]
            .filter(Boolean)
            .join(' ')}
          style={{ maxWidth }}
          onPointerEnter={hoverable ? keepOpen : undefined}
          onPointerLeave={hoverable ? leave : undefined}
        >
          {content}
          {arrow && <span className={styles.arrow} aria-hidden />}
        </div>
      )}
    </>
  );
};
