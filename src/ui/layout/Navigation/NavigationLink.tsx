import {
  forwardRef,
  type AriaAttributes,
  type MouseEvent,
  type Ref,
} from 'react';
import type { NavigationItem, NavigationProps } from './navigation.types';
import styles from './navigation.module.css';

interface NavigationLinkProps
  extends
    Pick<NavigationProps, 'onNavigate' | 'onSelect' | 'className'>,
    AriaAttributes {
  item: NavigationItem;
  active: boolean;
  iconOnly?: boolean;
}

const isPlainClick = (event: MouseEvent) =>
  event.button === 0 &&
  !event.metaKey &&
  !event.ctrlKey &&
  !event.shiftKey &&
  !event.altKey;

export const NavigationLink = forwardRef<HTMLElement, NavigationLinkProps>(
  (
    {
      item,
      active,
      iconOnly = false,
      onNavigate,
      onSelect,
      className,
      ...aria
    },
    ref,
  ) => {
    const { label, icon, href, badge, badgeLabel } = item;
    const hasBadge = badge === true || (typeof badge === 'number' && badge > 0);
    const badgeText =
      typeof badge === 'number' ? (badge > 99 ? '99+' : `${badge}`) : '';
    const extraLabel = hasBadge ? (badgeLabel ?? badgeText) : '';

    const props = {
      ...aria,
      className: [
        styles.link,
        iconOnly && styles.iconOnly,
        active && styles.active,
        className,
      ]
        .filter(Boolean)
        .join(' '),
      'aria-label':
        iconOnly || extraLabel
          ? [label, extraLabel].filter(Boolean).join(', ')
          : undefined,
      'aria-current': active ? ('page' as const) : undefined,
    };

    const content = (
      <>
        <span className={styles.icon} aria-hidden>
          {icon}
          {hasBadge && (
            <span className={`${styles.badge} ${badgeText ? '' : styles.dot}`}>
              {badgeText}
            </span>
          )}
        </span>
        {!iconOnly && <span className={styles.label}>{label}</span>}
      </>
    );

    if (href === undefined) {
      return (
        <button
          {...props}
          ref={ref as Ref<HTMLButtonElement>}
          type="button"
          onClick={() => onSelect?.(item)}
        >
          {content}
        </button>
      );
    }

    return (
      <a
        {...props}
        ref={ref as Ref<HTMLAnchorElement>}
        href={href}
        onClick={event => {
          if (!isPlainClick(event)) return;
          onSelect?.(item);
          if (!onNavigate) return;
          event.preventDefault();
          onNavigate(href, item);
        }}
      >
        {content}
      </a>
    );
  },
);

NavigationLink.displayName = 'NavigationLink';
