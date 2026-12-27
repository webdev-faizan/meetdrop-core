import type { HTMLAttributes } from 'react';

export type WallpaperVariant = 'default' | 'soft';

export interface WallpaperProps extends HTMLAttributes<HTMLDivElement> {
  variant?: WallpaperVariant;
}
