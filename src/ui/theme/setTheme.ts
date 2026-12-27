export type Theme = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'meetdrop-theme';
export const THEME_CHANGE_EVENT = 'meetdrop:themechange';

const systemTheme = (): ResolvedTheme =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

export const getStoredTheme = (): Theme => {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === 'light' || value === 'dark' || value === 'system' ? value : 'system';
  } catch {
    return 'system';
  }
};

export const resolveTheme = (theme: Theme): ResolvedTheme =>
  theme === 'system' ? systemTheme() : theme;

/** Applies a theme to <html data-theme="..."> and remembers the choice. */
export const setTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = resolveTheme(theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // storage unavailable (private mode) — theme still applies for this visit
  }
  window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, { detail: theme }));
};

/** Call once at startup to apply the saved (or system) theme. */
export const initTheme = () => {
  document.documentElement.dataset.theme = resolveTheme(getStoredTheme());
};
