import type { HTMLAttributes } from 'react';

export type GlassVariant = 'light' | 'medium' | 'strong' | 'overlay' | 'cell';

export type GlassRadius =
  'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full';

export type GlassPadding =
  0 | 4 | 8 | 12 | 16 | 20 | 24 | 32 | 40 | 48 | 64 | 96;

export type GlassElement =
  | 'div'
  | 'section'
  | 'article'
  | 'aside'
  | 'header'
  | 'footer'
  | 'main'
  | 'nav'
  | 'ul';

export interface GlassProps extends HTMLAttributes<HTMLElement> {
  as?: GlassElement;
  variant?: GlassVariant;
  radius?: GlassRadius;
  padding?: GlassPadding;
}
