import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import styles from './GlassBadge.module.css';

export type GlassBadgeTone =
  'neutral' | 'success' | 'warning' | 'error' | 'info';

export interface GlassBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: GlassBadgeTone;
  size?: 'medium' | 'small';
  startIcon?: ReactNode;
  dot?: boolean;
}

export const GlassBadge = forwardRef<HTMLSpanElement, GlassBadgeProps>(
  (
    {
      tone = 'neutral',
      size = 'medium',
      startIcon,
      dot = false,
      className,
      children,
      ...rest
    },
    ref,
  ) => (
    <span
      {...rest}
      ref={ref}
      className={[styles.badge, styles[tone], styles[size], className]
        .filter(Boolean)
        .join(' ')}
    >
      {dot && <span className={styles.dot} aria-hidden />}
      {startIcon && (
        <span className={styles.icon} aria-hidden>
          {startIcon}
        </span>
      )}
      {children}
    </span>
  ),
);

GlassBadge.displayName = 'GlassBadge';
