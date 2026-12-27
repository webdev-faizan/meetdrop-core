import * as react from 'react';
import { HTMLAttributes, ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes, InputHTMLAttributes, TextareaHTMLAttributes, FocusEventHandler, RefObject } from 'react';
export { cn } from '@meetdrop/core';

type GlassVariant = 'light' | 'medium' | 'strong' | 'overlay' | 'cell';
type GlassRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full';
type GlassPadding = 0 | 4 | 8 | 12 | 16 | 20 | 24 | 32 | 40 | 48 | 64 | 96;
type GlassElement = 'div' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'main' | 'nav' | 'ul';
interface GlassProps extends HTMLAttributes<HTMLElement> {
    as?: GlassElement;
    variant?: GlassVariant;
    radius?: GlassRadius;
    padding?: GlassPadding;
}

declare const Glass: react.ForwardRefExoticComponent<GlassProps & react.RefAttributes<HTMLElement>>;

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

type GlassInputVariant = 'text' | 'textarea' | 'select' | 'autocomplete';
type GlassInputSize = 'large' | 'medium' | 'small';
type GlassInputElement = HTMLInputElement | HTMLTextAreaElement | HTMLDivElement;
type GlassInputType = 'text' | 'email' | 'number' | 'password' | 'search' | 'tel' | 'url';
interface GlassInputOption {
    label: string;
    value: string;
    description?: string;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    disabled?: boolean;
    destructive?: boolean;
}
interface GlassInputBaseProps {
    id?: string;
    name?: string;
    label?: ReactNode;
    helperText?: ReactNode;
    error?: ReactNode;
    placeholder?: string;
    size?: GlassInputSize;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    clearable?: boolean;
    loading?: boolean;
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    className?: string;
    'aria-label'?: string;
}
interface GlassInputTextValueProps {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    showCount?: boolean;
}
type ManagedProps$1 = keyof GlassInputBaseProps | keyof GlassInputTextValueProps | 'children';
type GlassInputTextProps = GlassInputBaseProps & GlassInputTextValueProps & Omit<InputHTMLAttributes<HTMLInputElement>, ManagedProps$1 | 'type'> & {
    variant?: 'text';
    type?: GlassInputType;
    maxRows?: undefined;
};
type GlassInputTextareaProps = GlassInputBaseProps & GlassInputTextValueProps & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, ManagedProps$1> & {
    variant: 'textarea';
    maxRows?: number;
};
interface GlassInputOptionsProps extends GlassInputBaseProps {
    variant: 'select' | 'autocomplete';
    options: GlassInputOption[];
    renderValue?: (selected: GlassInputOption[]) => string;
    filterOptions?: false | ((options: GlassInputOption[], query: string) => GlassInputOption[]);
    onSearch?: (query: string) => void;
    onOpen?: () => void;
    onClose?: () => void;
    onFocus?: FocusEventHandler<HTMLElement>;
    onBlur?: FocusEventHandler<HTMLElement>;
    loadingText?: ReactNode;
    emptyText?: ReactNode;
    panelMaxHeight?: number;
}
interface GlassInputSingleSelectProps extends GlassInputOptionsProps {
    multiple?: false;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string, option: GlassInputOption | null) => void;
}
interface GlassInputMultiSelectProps extends GlassInputOptionsProps {
    multiple: true;
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[], option: GlassInputOption | null) => void;
}
type GlassInputSelectProps = GlassInputSingleSelectProps | GlassInputMultiSelectProps;
type GlassInputProps = GlassInputTextProps | GlassInputTextareaProps | GlassInputSelectProps;

declare const GlassInput: react.ForwardRefExoticComponent<GlassInputProps & react.RefAttributes<GlassInputElement>>;

type WallpaperVariant = 'default' | 'soft';
interface WallpaperProps extends HTMLAttributes<HTMLDivElement> {
    variant?: WallpaperVariant;
}

declare const Wallpaper: react.ForwardRefExoticComponent<WallpaperProps & react.RefAttributes<HTMLDivElement>>;

type GlassIconButtonVariant = 'glass' | 'contained' | 'outline' | 'text' | 'warning' | 'destructive';
type GlassIconButtonSize = 'large' | 'medium' | 'small' | 'extrasmall';
type GlassIconButtonTooltipSide = 'top' | 'bottom' | 'left' | 'right';
interface GlassIconButtonBaseProps {
    label: string;
    children: ReactNode;
    variant?: GlassIconButtonVariant;
    size?: GlassIconButtonSize;
    selected?: boolean;
    selectedIcon?: ReactNode;
    loading?: boolean;
    disabled?: boolean;
    badge?: number | boolean;
    badgeMax?: number;
    badgeLabel?: string;
    tooltip?: string | false;
    tooltipSide?: GlassIconButtonTooltipSide;
}
type ManagedProps = keyof GlassIconButtonBaseProps | 'aria-label';
type GlassIconButtonAsButtonProps = GlassIconButtonBaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, ManagedProps> & {
    href?: undefined;
};
type GlassIconButtonAsLinkProps = GlassIconButtonBaseProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, ManagedProps> & {
    href: string;
};
type GlassIconButtonProps = GlassIconButtonAsButtonProps | GlassIconButtonAsLinkProps;

type IconButtonElement = HTMLButtonElement | HTMLAnchorElement;
declare const GlassIconButton: react.ForwardRefExoticComponent<GlassIconButtonProps & react.RefAttributes<IconButtonElement>>;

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

export { Glass, GlassButton, GlassIconButton, GlassInput, ThemeSwitcher, Wallpaper, getStoredTheme, initTheme, resolveTheme, setTheme, useFocusTrap, useMediaQuery, useTheme };
export type { GlassButtonProps, GlassButtonSize, GlassButtonVariant, GlassElement, GlassIconButtonProps, GlassIconButtonSize, GlassIconButtonTooltipSide, GlassIconButtonVariant, GlassInputElement, GlassInputOption, GlassInputProps, GlassInputSize, GlassInputVariant, GlassPadding, GlassProps, GlassRadius, GlassVariant, ResolvedTheme, Theme, ThemeSwitcherProps, WallpaperProps, WallpaperVariant };
