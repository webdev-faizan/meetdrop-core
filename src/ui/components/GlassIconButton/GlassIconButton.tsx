import {
  forwardRef,
  useId,
  useImperativeHandle,
  useRef,
  type Ref,
} from 'react';
import { LoaderCircle } from 'lucide-react';
import type { GlassIconButtonProps } from './GlassIconButton.types';
import { Tooltip } from './Tooltip';
import { useTooltip } from './useTooltip';
import styles from './GlassIconButton.module.css';

type IconButtonElement = HTMLButtonElement | HTMLAnchorElement;

export const GlassIconButton = forwardRef<
  IconButtonElement,
  GlassIconButtonProps
>(
  (
    {
      label,
      children,
      variant = 'glass',
      size = 'medium',
      selected,
      selectedIcon,
      loading = false,
      disabled = false,
      badge,
      badgeMax = 99,
      badgeLabel,
      tooltip = label,
      tooltipSide = 'top',
      className,
      ...rest
    },
    ref,
  ) => {
    const isLink = rest.href !== undefined;
    const isInactive = disabled || loading;

    const elementRef = useRef<IconButtonElement | null>(null);
    const tooltipId = useId();
    const tooltipOpen = useTooltip(elementRef, Boolean(tooltip) && !isInactive);

    useImperativeHandle(ref, () => elementRef.current as IconButtonElement, [
      isLink,
    ]);

    const hasBadge = badge === true || (typeof badge === 'number' && badge > 0);
    let badgeText = '';
    if (typeof badge === 'number') {
      badgeText = badge > badgeMax ? `${badgeMax}+` : `${badge}`;
    }

    const fullLabel = hasBadge
      ? [label, badgeLabel ?? badgeText].filter(Boolean).join(', ')
      : label;
    const addsDescription = Boolean(tooltip) && tooltip !== label;

    const describedBy =
      [rest['aria-describedby'], tooltipOpen && addsDescription && tooltipId]
        .filter(Boolean)
        .join(' ') || undefined;

    const classNames = [
      styles.button,
      styles[size],
      styles[variant],
      selected && styles.selected,
      !isInactive && styles.interactive,
      loading && styles.loading,
      disabled && !loading && styles.disabled,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const icon = selected && selectedIcon ? selectedIcon : children;

    const content = (
      <>
        <span className={styles.icon} aria-hidden>
          {loading ? <LoaderCircle className={styles.spinner} /> : icon}
        </span>
        {hasBadge && (
          <span
            className={`${styles.badge} ${badgeText ? '' : styles.dot}`}
            aria-hidden
          >
            {badgeText}
          </span>
        )}
        {tooltipOpen && tooltip && (
          <Tooltip
            id={tooltipId}
            text={tooltip}
            side={tooltipSide}
            hidden={!addsDescription}
            anchorRef={elementRef}
          />
        )}
      </>
    );

    if (rest.href !== undefined) {
      const { href, target, rel, onClick, ...anchorProps } = rest;

      return (
        <a
          {...anchorProps}
          ref={elementRef as Ref<HTMLAnchorElement>}
          className={classNames}
          href={isInactive ? undefined : href}
          target={target}
          rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
          role={isInactive ? 'link' : anchorProps.role}
          aria-label={fullLabel}
          aria-describedby={describedBy}
          aria-disabled={isInactive || undefined}
          aria-busy={loading || undefined}
          aria-current={selected ? 'page' : anchorProps['aria-current']}
          onClick={isInactive ? undefined : onClick}
        >
          {content}
        </a>
      );
    }

    const { type = 'button', ...buttonProps } = rest;

    return (
      <button
        {...buttonProps}
        ref={elementRef as Ref<HTMLButtonElement>}
        type={type}
        className={classNames}
        disabled={isInactive}
        aria-label={fullLabel}
        aria-describedby={describedBy}
        aria-pressed={selected ?? buttonProps['aria-pressed']}
        aria-busy={loading || undefined}
      >
        {content}
      </button>
    );
  },
);

GlassIconButton.displayName = 'GlassIconButton';
