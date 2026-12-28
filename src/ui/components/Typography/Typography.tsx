import type { CSSProperties, ElementType } from 'react';
import type { TypographyProps, TypographyVariant } from './Typography.types';
import styles from './Typography.module.css';

const ELEMENTS: Record<TypographyVariant, ElementType> = {
  display: 'h1',
  titleLarge: 'h1',
  titleSecondary: 'h2',
  titleActive: 'h3',
  heading18: 'h3',
  heading16: 'h4',
  bodyRegular: 'p',
  bodyMedium: 'p',
  bodySemibold: 'p',
  bodyBold: 'p',
  row: 'span',
  labelButton: 'span',
  captionRegular: 'p',
  captionSemibold: 'p',
  captionBold: 'p',
  small: 'p',
  labelChip: 'span',
  badge: 'span',
  micro: 'span',
  otpDigit: 'span',
  mono: 'span',
};

export const Typography = <T extends ElementType = 'p'>({
  as,
  variant = 'bodyRegular',
  color = 'primary',
  align,
  lines,
  className,
  style,
  ...rest
}: TypographyProps<T>) => {
  const Component: ElementType = as ?? ELEMENTS[variant];

  return (
    <Component
      {...rest}
      className={[
        styles.root,
        styles[variant],
        styles[color],
        align && styles[align],
        lines && styles.clamp,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={lines ? ({ '--lines': lines, ...style } as CSSProperties) : style}
    />
  );
};
