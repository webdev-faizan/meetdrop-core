import type { ComponentPropsWithoutRef, ElementType } from 'react';

export type TypographyVariant =
  | 'display'
  | 'titleLarge'
  | 'titleSecondary'
  | 'titleActive'
  | 'heading18'
  | 'heading16'
  | 'bodyRegular'
  | 'bodyMedium'
  | 'bodySemibold'
  | 'bodyBold'
  | 'row'
  | 'labelButton'
  | 'captionRegular'
  | 'captionSemibold'
  | 'captionBold'
  | 'small'
  | 'labelChip'
  | 'badge'
  | 'micro'
  | 'otpDigit'
  | 'mono';

export type TypographyColor =
  | 'primary'
  | 'secondary'
  | 'brand'
  | 'success'
  | 'error'
  | 'warning'
  | 'info'
  | 'inverse'
  | 'inverseSecondary'
  | 'onBrand'
  | 'disabled'
  | 'inherit';

interface TypographyOwnProps<T extends ElementType> {
  as?: T;
  variant?: TypographyVariant;
  color?: TypographyColor;
  align?: 'start' | 'center' | 'end';
  lines?: number;
}

export type TypographyProps<T extends ElementType = 'p'> =
  TypographyOwnProps<T> &
    Omit<ComponentPropsWithoutRef<T>, keyof TypographyOwnProps<T>>;
