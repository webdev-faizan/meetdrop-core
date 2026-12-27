import { useEffect, useState } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { THEME_CHANGE_EVENT, getStoredTheme, setTheme, type Theme } from './setTheme';

/** Current theme choice, the theme actually shown, and a setter. Follows the OS in "system" mode. */
export const useTheme = () => {
  const [theme, setThemeState] = useState<Theme>(getStoredTheme);
  const systemDark = useMediaQuery('(prefers-color-scheme: dark)');

  useEffect(() => {
    const onChange = (event: Event) => setThemeState((event as CustomEvent<Theme>).detail);
    window.addEventListener(THEME_CHANGE_EVENT, onChange);
    return () => window.removeEventListener(THEME_CHANGE_EVENT, onChange);
  }, []);

  useEffect(() => {
    if (theme === 'system') document.documentElement.dataset.theme = systemDark ? 'dark' : 'light';
  }, [theme, systemDark]);

  const resolvedTheme = theme === 'system' ? (systemDark ? 'dark' : 'light') : theme;

  return { theme, resolvedTheme, setTheme } as const;
};
