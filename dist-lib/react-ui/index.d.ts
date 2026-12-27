import * as react from 'react';
import { ButtonHTMLAttributes, ReactNode, Ref, RefObject } from 'react';
export { cn } from '@meetdrop/core';

type GlassButtonVariant = 'primary' | 'glass' | 'ghost' | 'danger';
type GlassButtonSize = 'sm' | 'md' | 'lg';
interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /** Visual style. `glass` is the frosted translucent style. */
    variant?: GlassButtonVariant;
    size?: GlassButtonSize;
    fullWidth?: boolean;
    /** Shows a spinner and disables the button. */
    loading?: boolean;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    ref?: Ref<HTMLButtonElement>;
}

declare const GlassButton: ({ variant, size, fullWidth, loading, startIcon, endIcon, disabled, className, children, type, ref, ...rest }: GlassButtonProps) => react.JSX.Element;

/** Live result of a CSS media query, e.g. useMediaQuery('(min-width: 768px)') */
declare const useMediaQuery: (query: string) => boolean;

/**
 * Keeps keyboard focus inside `ref` while `active` is true (for sheets, popovers, dialogs).
 * Focus returns to the previously focused element when the trap is released.
 */
declare const useFocusTrap: (ref: RefObject<HTMLElement | null>, active?: boolean) => void;

type Theme = 'light' | 'dark' | 'system';
type ResolvedTheme = 'light' | 'dark';
declare const getStoredTheme: () => Theme;
declare const resolveTheme: (theme: Theme) => ResolvedTheme;
/** Applies a theme to <html data-theme="..."> and remembers the choice. */
declare const setTheme: (theme: Theme) => void;
/** Call once at startup to apply the saved (or system) theme. */
declare const initTheme: () => void;

/** Current theme choice, the theme actually shown, and a setter. Follows the OS in "system" mode. */
declare const useTheme: () => {
    readonly theme: Theme;
    readonly resolvedTheme: "light" | "dark";
    readonly setTheme: (theme: Theme) => void;
};

export { GlassButton, getStoredTheme, initTheme, resolveTheme, setTheme, useFocusTrap, useMediaQuery, useTheme };
export type { GlassButtonProps, GlassButtonSize, GlassButtonVariant, ResolvedTheme, Theme };
