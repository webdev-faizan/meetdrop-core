import * as react from 'react';
import { HTMLAttributes, ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes, InputHTMLAttributes, TextareaHTMLAttributes, FocusEventHandler, ReactElement, RefObject, AriaAttributes } from 'react';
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
type ManagedProps$2 = keyof GlassInputBaseProps | keyof GlassInputTextValueProps | 'children';
type GlassInputTextProps = GlassInputBaseProps & GlassInputTextValueProps & Omit<InputHTMLAttributes<HTMLInputElement>, ManagedProps$2 | 'type'> & {
    variant?: 'text';
    type?: GlassInputType;
    maxRows?: undefined;
};
type GlassInputTextareaProps = GlassInputBaseProps & GlassInputTextValueProps & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, ManagedProps$2> & {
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
type ManagedProps$1 = keyof GlassIconButtonBaseProps | 'aria-label';
type GlassIconButtonAsButtonProps = GlassIconButtonBaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, ManagedProps$1> & {
    href?: undefined;
};
type GlassIconButtonAsLinkProps = GlassIconButtonBaseProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, ManagedProps$1> & {
    href: string;
};
type GlassIconButtonProps = GlassIconButtonAsButtonProps | GlassIconButtonAsLinkProps;

type IconButtonElement = HTMLButtonElement | HTMLAnchorElement;
declare const GlassIconButton: react.ForwardRefExoticComponent<GlassIconButtonProps & react.RefAttributes<IconButtonElement>>;

type ChoiceSize = 'medium' | 'small';
interface ChoiceProps {
    label?: ReactNode;
    description?: ReactNode;
    error?: ReactNode;
    size?: ChoiceSize;
    card?: boolean;
    controlSide?: 'start' | 'end';
    className?: string;
}

interface CheckboxProps extends ChoiceProps, Omit<InputHTMLAttributes<HTMLInputElement>, keyof ChoiceProps | 'type'> {
    indeterminate?: boolean;
    onCheckedChange?: (checked: boolean) => void;
}

declare const Checkbox: react.ForwardRefExoticComponent<CheckboxProps & react.RefAttributes<HTMLInputElement>>;

interface GlassSwitchProps extends ChoiceProps, Omit<InputHTMLAttributes<HTMLInputElement>, keyof ChoiceProps | 'type'> {
    loading?: boolean;
    onCheckedChange?: (checked: boolean) => void;
}

declare const GlassSwitch: react.ForwardRefExoticComponent<GlassSwitchProps & react.RefAttributes<HTMLInputElement>>;

interface RadioButtonProps extends ChoiceProps, Omit<InputHTMLAttributes<HTMLInputElement>, keyof ChoiceProps | 'type' | 'value'> {
    value: string;
}
interface RadioOption {
    value: string;
    label: ReactNode;
    description?: ReactNode;
    disabled?: boolean;
}
interface RadioGroupProps {
    label?: ReactNode;
    helperText?: ReactNode;
    error?: ReactNode;
    options?: RadioOption[];
    children?: ReactNode;
    name?: string;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    orientation?: 'vertical' | 'horizontal';
    size?: ChoiceSize;
    card?: boolean;
    controlSide?: 'start' | 'end';
    disabled?: boolean;
    required?: boolean;
    className?: string;
    'aria-label'?: string;
}

declare const RadioButton: react.ForwardRefExoticComponent<RadioButtonProps & react.RefAttributes<HTMLInputElement>>;

declare const RadioGroup: ({ label, helperText, error, options, children, name, value: valueProp, defaultValue, onValueChange, orientation, size, card, controlSide, disabled, required, className, "aria-label": ariaLabel, }: RadioGroupProps) => react.JSX.Element;

type ManagedProps = 'children' | 'defaultValue' | 'max' | 'min' | 'size' | 'step' | 'type' | 'value';
interface GlassSliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, ManagedProps> {
    label?: ReactNode;
    helperText?: ReactNode;
    value?: number;
    defaultValue?: number;
    min?: number;
    max?: number;
    step?: number;
    onValueChange?: (value: number) => void;
    onValueCommit?: (value: number) => void;
    formatValue?: (value: number) => string;
    showValue?: boolean;
    showLimits?: boolean;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    card?: boolean;
}

declare const GlassSlider: react.ForwardRefExoticComponent<GlassSliderProps & react.RefAttributes<HTMLInputElement>>;

type GlassPopoverSide = 'top' | 'bottom' | 'left' | 'right';
type GlassPopoverAlign = 'start' | 'center' | 'end';
type GlassPopoverReason = 'trigger' | 'hover' | 'escape' | 'outside' | 'blur' | 'select';
interface GlassPopoverRenderProps {
    close: () => void;
}
interface GlassPopoverProps {
    label: string;
    children: ReactNode | ((props: GlassPopoverRenderProps) => ReactNode);
    trigger?: ReactElement;
    anchorRef?: RefObject<HTMLElement | null>;
    role?: 'dialog' | 'menu';
    openOn?: 'click' | 'hover';
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean, reason: GlassPopoverReason) => void;
    side?: GlassPopoverSide;
    align?: GlassPopoverAlign;
    offset?: number;
    screenMargin?: number;
    matchWidth?: boolean;
    width?: number | string;
    maxHeight?: number;
    openDelay?: number;
    closeDelay?: number;
    autoFocus?: boolean;
    restoreFocus?: boolean;
    closeOnOutside?: boolean;
    closeOnEscape?: boolean;
    disabled?: boolean;
    className?: string;
}
interface MenuItemProps {
    children: ReactNode;
    description?: ReactNode;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    selected?: boolean;
    disabled?: boolean;
    destructive?: boolean;
    keepOpen?: boolean;
    href?: string;
    target?: string;
    onSelect?: () => void;
    className?: string;
}

declare const GlassPopover: ({ label, children, trigger, anchorRef, role, openOn, open: openProp, defaultOpen, onOpenChange, side, align, offset, screenMargin, matchWidth, width, maxHeight, openDelay, closeDelay, autoFocus, restoreFocus, closeOnOutside, closeOnEscape, disabled, className, }: GlassPopoverProps) => react.JSX.Element;

declare const MenuItem: ({ children, description, startIcon, endIcon, selected, disabled, destructive, keepOpen, href, target, onSelect, className, }: MenuItemProps) => react.JSX.Element;
declare const MenuSeparator: () => react.JSX.Element;

type TooltipSide = 'top' | 'bottom' | 'left' | 'right';
type TooltipAlign = 'start' | 'center' | 'end';
interface TooltipProps extends AriaAttributes {
    content: ReactNode;
    children: ReactElement;
    side?: TooltipSide;
    align?: TooltipAlign;
    arrow?: boolean;
    offset?: number;
    maxWidth?: number;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    openDelay?: number;
    closeDelay?: number;
    touchDelay?: number;
    touchCloseDelay?: number;
    openOnHover?: boolean;
    openOnFocus?: boolean;
    openOnTouch?: boolean;
    hoverable?: boolean;
    asLabel?: boolean;
    disabled?: boolean;
    className?: string;
}

declare const Tooltip: ({ content, children, side, align, arrow, offset, maxWidth, open: openProp, defaultOpen, onOpenChange, openDelay, closeDelay, touchDelay, touchCloseDelay, openOnHover, openOnFocus, openOnTouch, hoverable, asLabel, disabled, className, ...triggerProps }: TooltipProps) => react.JSX.Element;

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

export { Checkbox, Glass, GlassButton, GlassIconButton, GlassInput, GlassPopover, GlassSlider, GlassSwitch, MenuItem, MenuSeparator, RadioButton, RadioGroup, ThemeSwitcher, Tooltip, Wallpaper, getStoredTheme, initTheme, resolveTheme, setTheme, useFocusTrap, useMediaQuery, useTheme };
export type { CheckboxProps, ChoiceProps, ChoiceSize, GlassButtonProps, GlassButtonSize, GlassButtonVariant, GlassElement, GlassIconButtonProps, GlassIconButtonSize, GlassIconButtonTooltipSide, GlassIconButtonVariant, GlassInputElement, GlassInputOption, GlassInputProps, GlassInputSize, GlassInputVariant, GlassPadding, GlassPopoverAlign, GlassPopoverProps, GlassPopoverReason, GlassPopoverSide, GlassProps, GlassRadius, GlassSliderProps, GlassSwitchProps, GlassVariant, MenuItemProps, RadioButtonProps, RadioGroupProps, RadioOption, ResolvedTheme, Theme, ThemeSwitcherProps, TooltipAlign, TooltipProps, TooltipSide, WallpaperProps, WallpaperVariant };
