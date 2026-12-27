import { forwardRef } from 'react';
import type { WallpaperProps } from './Wallpaper.types';
import styles from './Wallpaper.module.css';

export const Wallpaper = forwardRef<HTMLDivElement, WallpaperProps>(
  ({ variant = 'default', className, children, ...rest }, ref) => {
    const classNames = [
      styles.wallpaper,
      variant === 'soft' && styles.soft,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div {...rest} ref={ref} className={classNames}>
        {children}
      </div>
    );
  },
);

Wallpaper.displayName = 'Wallpaper';
