import { forwardRef, useEffect, useState, type Ref } from 'react';
import { Check, LoaderCircle } from 'lucide-react';
import type { GlassButtonProps, GlassButtonSize } from './GlassButton.types';
import styles from './GlassButton.module.css';

const ICON_SIZES: Record<GlassButtonSize, number> = {
  large: 20,
  medium: 18,
  small: 16,
  extrasmall: 14,
};

export const GlassButton = forwardRef<HTMLButtonElement | HTMLAnchorElement, GlassButtonProps>(
  (
    {
      variant = 'contained',
      size = 'large',
      severity = 'default',
      loading = false,
      selected,
      disabled = false,
      fullWidth = false,
      successLabel,
      successDuration,
      startIcon,
      endIcon,
      className,
      children,
      ...rest
    },
    ref
  ) => {
    const [successEnded, setSuccessEnded] = useState(false);

    useEffect(() => {
      if (severity !== 'success' || !successDuration) return;

      const timer = setTimeout(() => setSuccessEnded(true), successDuration);

      return () => {
        clearTimeout(timer);
        setSuccessEnded(false);
      };
    }, [severity, successDuration]);

    const isInactive = disabled || loading;
    const isSuccess = severity === 'success' && !successEnded && !loading;
    const iconSize = ICON_SIZES[size];

    const classNames = [
      styles.button,
      styles[size],
      styles[variant],
      selected && styles.selected,
      isSuccess && styles.success,
      fullWidth && styles.fullWidth,
      !isInactive && styles.interactive,
      loading && styles.loading,
      disabled && !loading && styles.disabled,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    let leadingIcon = startIcon;

    if (loading) {
      leadingIcon = <LoaderCircle className={styles.spinner} size={iconSize} aria-hidden />;
    } else if (isSuccess) {
      leadingIcon = <Check size={iconSize} aria-hidden />;
    }

    const content = (
      <>
        {leadingIcon}
        {isSuccess && successLabel ? successLabel : children}
        {endIcon}
      </>
    );

    if (rest.href !== undefined) {
      const { href, target, rel, onClick, ...anchorProps } = rest;

      return (
        <a
          {...anchorProps}
          ref={ref as Ref<HTMLAnchorElement>}
          className={classNames}
          href={isInactive ? undefined : href}
          target={target}
          rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
          role={isInactive ? 'link' : anchorProps.role}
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
        ref={ref as Ref<HTMLButtonElement>}
        type={type}
        className={classNames}
        disabled={isInactive}
        aria-busy={loading || undefined}
        aria-pressed={selected}
      >
        {content}
      </button>
    );
  }
);

GlassButton.displayName = 'GlassButton';
