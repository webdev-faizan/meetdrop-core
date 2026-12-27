import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { useTheme } from '../../theme/useTheme';
import type { Theme } from '../../theme/setTheme';
import styles from './ThemeSwitcher.module.css';
import type { ThemeSwitcherProps } from './ThemeSwitcher.types';

const icon = (path: ReactNode) => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {path}
  </svg>
);

const OPTIONS: { value: Theme; label: string; icon: ReactNode }[] = [
  {
    value: 'light',
    label: 'Light theme',
    icon: icon(
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </>
    ),
  },
  {
    value: 'dark',
    label: 'Dark theme',
    icon: icon(<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />),
  },
  {
    value: 'system',
    label: 'Use device theme',
    icon: icon(
      <>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </>
    ),
  },
];

/** Glass segmented control for choosing light, dark or device theme. */
export const ThemeSwitcher = ({ showSystem = true, className, ...rest }: ThemeSwitcherProps) => {
  const { theme, setTheme } = useTheme();
  const options = showSystem ? OPTIONS : OPTIONS.filter(option => option.value !== 'system');

  return (
    <div role="radiogroup" aria-label="Theme" className={cn(styles.switcher, className)} {...rest}>
      {options.map(option => {
        const selected = theme === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={option.label}
            title={option.label}
            className={cn(styles.option, selected && styles.selected)}
            onClick={() => setTheme(option.value)}
          >
            {option.icon}
          </button>
        );
      })}
    </div>
  );
};
