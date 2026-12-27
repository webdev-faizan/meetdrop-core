import { cn } from '../../utils/cn';
import styles from './GlassButton.module.css';
import type { GlassButtonProps } from './GlassButton.types';

export const GlassButton = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  startIcon,
  endIcon,
  disabled,
  className,
  children,
  type = 'button',
  ref,
  ...rest
}: GlassButtonProps) => (
  <button
    ref={ref}
    type={type}
    className={cn(
      styles.button,
      styles[variant],
      styles[size],
      fullWidth && styles.fullWidth,
      loading && styles.loading,
      className
    )}
    disabled={disabled || loading}
    aria-busy={loading || undefined}
    {...rest}
  >
    {loading ? <span className={styles.spinner} aria-hidden="true" /> : startIcon}
    {children && <span className={styles.label}>{children}</span>}
    {!loading && endIcon}
  </button>
);
