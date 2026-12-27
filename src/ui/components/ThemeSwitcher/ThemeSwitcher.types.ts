import type { HTMLAttributes } from 'react';

export interface ThemeSwitcherProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Show the "system" (follow device) option. Defaults to true. */
  showSystem?: boolean;
}
