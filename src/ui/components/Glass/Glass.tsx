import { createElement, forwardRef } from 'react';
import type { GlassProps } from './Glass.types';
import styles from './Glass.module.css';

export const Glass = forwardRef<HTMLElement, GlassProps>(
  (
    {
      as = 'div',
      variant = 'medium',
      radius = '2xl',
      padding = 0,
      className,
      style,
      children,
      ...rest
    },
    ref,
  ) =>
    createElement(
      as,
      {
        ...rest,
        ref,
        className: [styles[variant], className].filter(Boolean).join(' '),
        style: {
          borderRadius: radius === 'none' ? 0 : `var(--radius-${radius})`,
          padding: padding ? `var(--space-${padding})` : 0,
          ...style,
        },
      },
      children,
    ),
);

Glass.displayName = 'Glass';
