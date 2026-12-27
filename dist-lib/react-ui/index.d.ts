import * as react from 'react';
import { ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes, HTMLAttributes, RefObject } from 'react';
export { cn } from '@meetdrop/core';

type GlassButtonVariant = 'contained' | 'glass' | 'outline' | 'text' | 'link' | 'warning' | 'destructive';
type GlassButtonSize = 'large' | 'medium' | 'small' | 'extrasmall';
type GlassButtonSeverity = 'default' | 'success';
interface GlassButtonBaseProps {
    variant?: GlassButtonVariant;
    size?: GlassButtonSize;
    severity?: GlassButtonSeverity;
    loading?: boolean;
    selected?: boolean;
    disabled?: boolean;
    fullWidth?: boolean;
    successLabel?: string;
    successDuration?: number;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    children?: ReactNode;
}
type GlassButtonAsButtonProps = GlassButtonBaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof GlassButtonBaseProps> & {
    href?: undefined;
};
type GlassButtonAsLinkProps = GlassButtonBaseProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof GlassButtonBaseProps> & {
    href: string;
};
type GlassButtonProps = GlassButtonAsButtonProps | GlassButtonAsLinkProps;

declare const GlassButton: react.ForwardRefExoticComponent<GlassButtonProps & react.RefAttributes<HTMLButtonElement | HTMLAnchorElement>>;

interface ThemeSwitcherProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** Show the "system" (follow device) option. Defaults to true. */
    showSystem?: boolean;
}

/** Glass segmented control for choosing light, dark or device theme. */
declare const ThemeSwitcher: ({ showSystem, className, ...rest }: ThemeSwitcherProps) => react.JSX.Element;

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

export { GlassButton, ThemeSwitcher, getStoredTheme, initTheme, resolveTheme, setTheme, useFocusTrap, useMediaQuery, useTheme };
export type { GlassButtonProps, GlassButtonSize, GlassButtonVariant, ResolvedTheme, Theme, ThemeSwitcherProps };
