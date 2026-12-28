import * as react from 'react';
import { HTMLAttributes, ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes, InputHTMLAttributes, TextareaHTMLAttributes, FocusEventHandler, ReactElement, RefObject, AriaAttributes, MouseEventHandler, SVGProps, CSSProperties, ElementType, ComponentPropsWithoutRef } from 'react';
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

interface CodeInputProps {
    id?: string;
    name?: string;
    label?: ReactNode;
    helperText?: ReactNode;
    error?: ReactNode;
    length?: number;
    type?: 'letters' | 'numbers';
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    onComplete?: (value: string) => void;
    autoFocus?: boolean;
    disabled?: boolean;
    required?: boolean;
    className?: string;
    'aria-label'?: string;
}
declare const CodeInput: react.ForwardRefExoticComponent<CodeInputProps & react.RefAttributes<HTMLInputElement>>;

type GlassBadgeTone = 'neutral' | 'success' | 'warning' | 'error' | 'info';
interface GlassBadgeProps extends HTMLAttributes<HTMLSpanElement> {
    tone?: GlassBadgeTone;
    size?: 'medium' | 'small';
    startIcon?: ReactNode;
    dot?: boolean;
}
declare const GlassBadge: react.ForwardRefExoticComponent<GlassBadgeProps & react.RefAttributes<HTMLSpanElement>>;

interface DateRange {
    from: string;
    to: string;
}
interface CalendarTexts {
    previousMonth: string;
    nextMonth: string;
    previousYear: string;
    nextYear: string;
    chooseMonth: string;
    chooseDate: string;
    pickStart: string;
    pickEnd: string;
    days: (count: number) => string;
    clear: string;
    done: string;
}
interface CalendarBaseProps {
    min?: string;
    max?: string;
    disableFuture?: boolean;
    disablePast?: boolean;
    isDateDisabled?: (date: string) => boolean;
    locale?: string;
    weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
    texts?: Partial<CalendarTexts>;
}
interface SingleValueProps {
    mode?: 'single';
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    presets?: {
        label: string;
        value: string;
    }[];
}
interface RangeValueProps {
    mode: 'range';
    value?: DateRange;
    defaultValue?: DateRange;
    onValueChange?: (value: DateRange) => void;
    presets?: {
        label: string;
        value: DateRange;
    }[];
}
interface CalendarOwnProps extends CalendarBaseProps {
    autoFocus?: boolean;
    className?: string;
    'aria-label'?: string;
}
type GlassCalendarProps = CalendarOwnProps & (SingleValueProps | RangeValueProps);
interface DatePickerOwnProps extends CalendarBaseProps, GlassInputBaseProps {
    formatDate?: (date: Date) => string;
    onOpenChange?: (open: boolean) => void;
}
type GlassDatePickerProps = DatePickerOwnProps & (SingleValueProps | RangeValueProps);

declare const GlassCalendar: ({ mode, value: valueProp, defaultValue, onValueChange, presets, min, max, disableFuture, disablePast, isDateDisabled, locale, weekStartsOn, texts: textsProp, autoFocus, className, "aria-label": ariaLabel, }: GlassCalendarProps) => react.JSX.Element;

declare const GlassDatePicker: react.ForwardRefExoticComponent<GlassDatePickerProps & react.RefAttributes<HTMLButtonElement>>;

declare const toDateKey: (date: Date) => string;
declare const toDate: (key: string) => Date;
declare const getToday: () => string;
declare const addDays: (key: string, amount: number) => string;
declare const addMonths: (key: string, amount: number) => string;

type GlassDialogReason = 'close' | 'escape' | 'outside' | 'cancel' | 'confirm';
type GlassDialogSize = 'small' | 'medium' | 'large';
type GlassDialogStatus = 'default' | 'success' | 'warning' | 'error' | 'loading';
interface GlassDialogProps {
    open: boolean;
    onOpenChange: (open: boolean, reason: GlassDialogReason) => void;
    title: string;
    icon?: ReactNode;
    heading?: ReactNode;
    description?: ReactNode;
    children?: ReactNode;
    footer?: ReactNode;
    size?: GlassDialogSize;
    position?: 'sheet' | 'center';
    showHeader?: boolean;
    showClose?: boolean;
    closeLabel?: string;
    closeOnOutside?: boolean;
    closeOnEscape?: boolean;
    busy?: boolean;
    initialFocusRef?: RefObject<HTMLElement | null>;
    role?: 'dialog' | 'alertdialog';
    className?: string;
}
interface GlassAlertProps {
    open: boolean;
    onOpenChange: (open: boolean, reason: GlassDialogReason) => void;
    title: string;
    description?: ReactNode;
    children?: ReactNode;
    status?: GlassDialogStatus;
    icon?: ReactNode;
    confirmText?: ReactNode;
    confirmIcon?: ReactNode;
    cancelText?: ReactNode;
    hideCancel?: boolean;
    destructive?: boolean;
    loading?: boolean;
    confirmDisabled?: boolean;
    closeOnOutside?: boolean;
    closeOnEscape?: boolean;
    onConfirm?: () => unknown;
    onCancel?: () => void;
    className?: string;
}
interface ConfirmOptions extends Omit<GlassAlertProps, 'open' | 'onOpenChange' | 'loading' | 'onCancel' | 'status'> {
    status?: Exclude<GlassDialogStatus, 'loading'>;
}

type Confirm = (options: ConfirmOptions) => Promise<boolean>;
interface ConfirmProviderProps {
    children: ReactNode;
    defaultOptions?: Partial<ConfirmOptions>;
}
declare const ConfirmProvider: ({ children, defaultOptions, }: ConfirmProviderProps) => react.JSX.Element;
declare const useConfirm: () => Confirm;

interface DialogIconProps {
    status?: GlassDialogStatus | 'brand';
    children?: ReactNode;
}
declare const DialogIcon: ({ status, children }: DialogIconProps) => react.JSX.Element;

declare const GlassAlert: ({ open, onOpenChange, title, description, children, status, icon, confirmText, confirmIcon, cancelText, hideCancel, destructive, loading, confirmDisabled, closeOnOutside, closeOnEscape, onConfirm, onCancel, className, }: GlassAlertProps) => react.JSX.Element;

declare const GlassDialog: ({ open, onOpenChange, title, icon, heading, description, children, footer, size, position, showHeader, showClose, closeLabel, closeOnOutside, closeOnEscape, busy, initialFocusRef, role, className, }: GlassDialogProps) => react.JSX.Element | null;

type GlassNoteTone = 'warning' | 'error' | 'success' | 'info';
interface GlassNoteProps extends HTMLAttributes<HTMLDivElement> {
    tone?: GlassNoteTone;
    heading?: ReactNode;
    icon?: ReactNode;
    action?: ReactNode;
}
declare const GlassNote: ({ tone, heading, icon, action, className, children, ...rest }: GlassNoteProps) => react.JSX.Element;

type ToastTone = 'success' | 'error' | 'warning' | 'info' | 'loading';
interface ToastAction {
    label: string;
    onAction: () => unknown;
    keepOpen?: boolean;
}
interface GlassToastProps {
    tone?: ToastTone;
    title: ReactNode;
    message?: ReactNode;
    icon?: ReactNode;
    action?: ToastAction;
    progress?: number;
    closable?: boolean;
    closeLabel?: string;
    onClose?: () => void;
    className?: string;
}
interface ToastOptions extends Pick<GlassToastProps, 'message' | 'icon' | 'action' | 'progress' | 'closable' | 'closeLabel'> {
    id?: string;
    duration?: number;
    onClose?: () => void;
}
type ToastPosition = 'top' | 'top-left' | 'top-right' | 'bottom' | 'bottom-left' | 'bottom-right';

declare const GlassToast: ({ tone, title, message, icon, action, progress, closable, closeLabel, onClose, className, }: GlassToastProps) => react.JSX.Element;

interface ToasterProps {
    position?: ToastPosition;
    limit?: number;
    offset?: number;
    label?: string;
}
declare const Toaster: ({ position, limit, offset, label, }: ToasterProps) => react.JSX.Element | null;

type ToastContent = ReactNode | (ToastOptions & {
    title: ReactNode;
});
interface PromiseContent<T> {
    loading: ToastContent;
    success: ToastContent | ((result: T) => ToastContent);
    error: ToastContent | ((error: unknown) => ToastContent);
}
declare const toast: {
    success: (title: ReactNode, options?: ToastOptions) => string;
    error: (title: ReactNode, options?: ToastOptions) => string;
    warning: (title: ReactNode, options?: ToastOptions) => string;
    info: (title: ReactNode, options?: ToastOptions) => string;
    loading: (title: ReactNode, options?: ToastOptions) => string;
    promise: <T>(work: Promise<T>, content: PromiseContent<T>) => Promise<T>;
    update: (id: string, changes: Partial<ToastOptions> & {
        title?: ReactNode;
        tone?: ToastTone;
    }) => void;
    dismiss: (id?: string) => void;
};

interface MessageBoxProps {
    onSend: (message: string) => void;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    label?: string;
    placeholder?: string;
    startActions?: ReactNode;
    actions?: ReactNode;
    sendLabel?: string;
    sendOnEnter?: boolean;
    canSendEmpty?: boolean;
    sending?: boolean;
    disabled?: boolean;
    maxLength?: number;
    maxRows?: number;
    autoFocus?: boolean;
    className?: string;
}
declare const MessageBox: react.ForwardRefExoticComponent<MessageBoxProps & react.RefAttributes<HTMLTextAreaElement>>;

declare const DRAWN: {
    beard: {
        label: string;
        image: string;
    };
    hijab: {
        label: string;
        image: string;
    };
    glasses: {
        label: string;
        image: string;
    };
    'long-hair': {
        label: string;
        image: string;
    };
    'wool-cap': {
        label: string;
        image: string;
    };
    curly: {
        label: string;
        image: string;
    };
    headset: {
        label: string;
        image: string;
    };
    bun: {
        label: string;
        image: string;
    };
    silver: {
        label: string;
        image: string;
    };
    hoodie: {
        label: string;
        image: string;
    };
    cat: {
        label: string;
        image: string;
    };
    robot: {
        label: string;
        image: string;
    };
};
declare const INITIALS: {
    'initials-green': {
        label: string;
        background: string;
        color: string;
    };
    'initials-forest': {
        label: string;
        background: string;
        color: string;
    };
    'initials-ink': {
        label: string;
        background: string;
        color: string;
    };
    'initials-mint': {
        label: string;
        background: string;
        color: string;
    };
    'initials-gold': {
        label: string;
        background: string;
        color: string;
    };
    'initials-grey': {
        label: string;
        background: string;
        color: string;
    };
};
type AvatarPicture = keyof typeof DRAWN | keyof typeof INITIALS;

type Presence = 'online' | 'offline';
interface AvatarProps {
    name: string;
    picture?: AvatarPicture | 'soft';
    src?: string;
    size?: number;
    presence?: Presence;
    decorative?: boolean;
    className?: string;
}
declare const Avatar: ({ name, picture, src, size, presence, decorative, className, }: AvatarProps) => react.JSX.Element;

interface PicturePickerProps {
    name: string;
    label?: ReactNode;
    pictures?: AvatarPicture[];
    value?: AvatarPicture;
    defaultValue?: AvatarPicture;
    onValueChange?: (picture: AvatarPicture) => void;
    size?: number;
    disabled?: boolean;
    className?: string;
    'aria-label'?: string;
}
declare const PicturePicker: ({ name, label, pictures, value: valueProp, defaultValue, onValueChange, size, disabled, className, "aria-label": ariaLabel, }: PicturePickerProps) => react.JSX.Element;

interface SegmentedOption {
    value: string;
    label: ReactNode;
    icon?: ReactNode;
    disabled?: boolean;
    'aria-label'?: string;
}
interface SegmentedControlProps {
    options: SegmentedOption[];
    label?: ReactNode;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    name?: string;
    size?: 'medium' | 'small';
    disabled?: boolean;
    className?: string;
    'aria-label'?: string;
}
declare const SegmentedControl: ({ options, label, value: valueProp, defaultValue, onValueChange, name, size, disabled, className, "aria-label": ariaLabel, }: SegmentedControlProps) => react.JSX.Element;

interface SelectMarkProps {
    selected?: boolean;
    size?: 'medium' | 'small';
    className?: string;
}
declare const SelectMark: ({ selected, size, className, }: SelectMarkProps) => react.JSX.Element;

type FileRejectReason = 'type' | 'size' | 'folder' | 'count';
interface RejectedFile {
    name: string;
    reason: FileRejectReason;
}

interface DropAreaProps {
    onFiles: (files: File[]) => void;
    onReject?: (files: RejectedFile[]) => void;
    title?: ReactNode;
    description?: ReactNode;
    dropTitle?: ReactNode;
    buttonText?: ReactNode;
    media?: ReactNode;
    showRings?: boolean;
    accept?: string;
    maxSize?: number;
    multiple?: boolean;
    compact?: boolean;
    disabled?: boolean;
    className?: string;
}
declare const DropArea: ({ onFiles, onReject, title, description, dropTitle, buttonText, media, showRings, accept, maxSize, multiple, compact, disabled, className, }: DropAreaProps) => react.JSX.Element;

interface EmptyStateProps {
    title: ReactNode;
    description?: ReactNode;
    icon?: ReactNode;
    actions?: ReactNode;
    headingLevel?: 'h1' | 'h2' | 'h3';
    className?: string;
}
declare const EmptyState: ({ title, description, icon, actions, headingLevel: Heading, className, }: EmptyStateProps) => react.JSX.Element;

interface GroupedListProps {
    children: ReactNode;
    label?: ReactNode;
    footer?: ReactNode;
    className?: string;
    'aria-label'?: string;
}
declare const GroupedList: ({ children, label, footer, className, "aria-label": ariaLabel, }: GroupedListProps) => react.JSX.Element;

interface ListRowProps {
    title: ReactNode;
    description?: ReactNode;
    startIcon?: ReactNode;
    avatar?: ReactNode;
    end?: ReactNode;
    showChevron?: boolean;
    href?: string;
    target?: string;
    onClick?: MouseEventHandler<HTMLElement>;
    labelFor?: string;
    selected?: boolean;
    destructive?: boolean;
    disabled?: boolean;
    className?: string;
}
declare const ListRow: ({ title, description, startIcon, avatar, end, showChevron, href, target, onClick, labelFor, selected, destructive, disabled, className, }: ListRowProps) => react.JSX.Element;

interface LogoProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'width' | 'height'> {
    size?: number;
    showName?: boolean;
    title?: string;
}
declare const Logo: ({ size, showName, title, className, ...rest }: LogoProps) => react.JSX.Element;

interface ProgressBarProps {
    label: string;
    value?: number;
    max?: number;
    tone?: 'brand' | 'warning' | 'error';
    valueText?: string;
    className?: string;
}
declare const ProgressBar: ({ label, value, max, tone, valueText, className, }: ProgressBarProps) => react.JSX.Element;

interface QrCodeProps {
    value: string;
    label?: string;
    size?: number;
    logo?: ReactNode;
    className?: string;
}
declare const QrCode: ({ value, label, size, logo, className, }: QrCodeProps) => react.JSX.Element;

interface SkeletonProps {
    width?: number | string;
    height?: number | string;
    circle?: boolean;
    className?: string;
}
declare const Skeleton: ({ width, height, circle, className, }: SkeletonProps) => react.JSX.Element;
interface SkeletonListProps {
    rows?: number;
    label?: string;
    showAvatar?: boolean;
    className?: string;
}
declare const SkeletonList: ({ rows, label, showAvatar, className, }: SkeletonListProps) => react.JSX.Element;

interface PersonRowProps extends Pick<AvatarProps, 'picture' | 'src'>, Pick<ListRowProps, 'avatar' | 'description' | 'end' | 'href' | 'onClick' | 'selected' | 'disabled' | 'className'> {
    name: string;
}

interface CallRowProps extends Omit<PersonRowProps, 'end'> {
    type: 'audio' | 'video';
    time: string;
    duration?: number;
    missed?: boolean;
}
declare const CallRow: ({ name, type, time, duration, missed, picture, src, avatar, description, className, ...row }: CallRowProps) => react.JSX.Element;

interface ContactRowProps extends PersonRowProps {
    presence?: Presence;
}
declare const ContactRow: ({ name, picture, src, presence, avatar, description, className, ...row }: ContactRowProps) => react.JSX.Element;

interface GroupAvatarProps {
    name: string;
    members?: string[];
    src?: string;
    size?: number;
    decorative?: boolean;
    className?: string;
}
declare const GroupAvatar: ({ name, members, src, size, decorative, className, }: GroupAvatarProps) => react.JSX.Element;

interface GroupRowProps extends Omit<PersonRowProps, 'picture'> {
    count: number;
}
declare const GroupRow: ({ name, count, src, avatar, description, className, ...row }: GroupRowProps) => react.JSX.Element;

interface MemberRowProps extends PersonRowProps {
    presence?: Presence;
    host?: boolean;
    you?: boolean;
}
declare const MemberRow: ({ name, picture, src, presence, host, you, avatar, description, className, ...row }: MemberRowProps) => react.JSX.Element;

interface PersonShortcutProps extends Pick<AvatarProps, 'picture' | 'src' | 'presence'> {
    name: string;
    label?: string;
    href?: string;
    onClick?: MouseEventHandler<HTMLElement>;
    className?: string;
}
declare const PersonShortcut: ({ name, picture, src, presence, label, href, onClick, className, }: PersonShortcutProps) => react.JSX.Element;

interface PickRowProps extends Omit<PersonRowProps, 'end' | 'href' | 'onClick' | 'selected'> {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    presence?: Presence;
}
declare const PickRow: ({ name, checked, onCheckedChange, picture, src, presence, avatar, description, disabled, className, }: PickRowProps) => react.JSX.Element;

interface ThrowFileAreaProps {
    children: ReactNode;
    onThrow: (files: File[], personId: string) => void;
    onThrowToAll?: (files: File[]) => void;
    onReject?: (files: RejectedFile[]) => void;
    onHoldChange?: (isHolding: boolean) => void;
    accept?: string;
    maxSize?: number;
    multiple?: boolean;
    className?: string;
    style?: CSSProperties;
}
declare const ThrowFileArea: ({ children, onThrow, onThrowToAll, onReject, onHoldChange, accept, maxSize, multiple, className, style, }: ThrowFileAreaProps) => react.JSX.Element;

interface ThrowTransfer {
    status: 'waiting' | 'sending' | 'delivered';
    value?: number;
    detail?: string;
    type?: string;
}
interface ThrowTargetProps {
    id: string;
    name: string;
    children: ReactNode;
    transfer?: ThrowTransfer;
    onCancel?: () => void;
    disabled?: boolean;
    className?: string;
    style?: CSSProperties;
}
declare const ThrowTarget: ({ id, name, children, transfer, onCancel, disabled, className, style, }: ThrowTargetProps) => react.JSX.Element;

interface ThrowableFileProps {
    file: File;
    children?: ReactNode;
    disabled?: boolean;
    onClick?: () => void;
    className?: string;
}
declare const ThrowableFile: ({ file, children, disabled, onClick, className, }: ThrowableFileProps) => react.JSX.Element;

interface ThrownFileProps {
    name: string;
    size?: number;
    type?: string;
    state?: 'holding' | 'flying';
    className?: string;
}
declare const ThrownFile: react.ForwardRefExoticComponent<ThrownFileProps & react.RefAttributes<HTMLDivElement>>;

declare const formatFileSize: (bytes: number) => string;

type TypographyVariant = 'display' | 'titleLarge' | 'titleSecondary' | 'titleActive' | 'heading18' | 'heading16' | 'bodyRegular' | 'bodyMedium' | 'bodySemibold' | 'bodyBold' | 'row' | 'labelButton' | 'captionRegular' | 'captionSemibold' | 'captionBold' | 'small' | 'labelChip' | 'badge' | 'micro' | 'otpDigit' | 'mono';
type TypographyColor = 'primary' | 'secondary' | 'brand' | 'success' | 'error' | 'warning' | 'info' | 'inverse' | 'inverseSecondary' | 'onBrand' | 'disabled' | 'inherit';
interface TypographyOwnProps<T extends ElementType> {
    as?: T;
    variant?: TypographyVariant;
    color?: TypographyColor;
    align?: 'start' | 'center' | 'end';
    lines?: number;
}
type TypographyProps<T extends ElementType = 'p'> = TypographyOwnProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof TypographyOwnProps<T>>;

declare const Typography: <T extends ElementType = "p">({ as, variant, color, align, lines, className, style, ...rest }: TypographyProps<T>) => react.JSX.Element;

interface NavigationItem {
    value: string;
    label: string;
    icon: ReactNode;
    href?: string;
    badge?: number | boolean;
    badgeLabel?: string;
    phone?: 'tab' | 'separate' | 'hidden';
}
interface NavigationProps {
    items: NavigationItem[];
    value?: string;
    onNavigate?: (href: string, item: NavigationItem) => void;
    onSelect?: (item: NavigationItem) => void;
    label?: string;
    className?: string;
}

interface AppShellProps extends Omit<NavigationProps, 'className'> {
    children: ReactNode;
    account?: ReactNode;
    logo?: ReactNode;
}
declare const AppShell: ({ children, account, logo, ...navigation }: AppShellProps) => react.JSX.Element;

interface GlassSidebarProps extends NavigationProps {
    logo?: ReactNode;
    footer?: ReactNode;
}
declare const GlassSidebar: ({ items, value, onNavigate, onSelect, label, logo, footer, className, }: GlassSidebarProps) => react.JSX.Element;

type GlassTabBarProps = NavigationProps;
declare const GlassTabBar: ({ items, value, onNavigate, onSelect, label, className, }: GlassTabBarProps) => react.JSX.Element;

interface TabBarTabletProps extends NavigationProps {
    logo?: ReactNode;
}
declare const TabBarTablet: ({ items, value, onNavigate, onSelect, label, logo, className, }: TabBarTabletProps) => react.JSX.Element;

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

/**
 * Every design token as a typed CSS variable reference.
 * Values are `var(--name)` strings, so they follow the active theme and work in inline styles.
 *
 *   tokens.color.brandDefault  → 'var(--brand-default)'
 *   tokens.space[16]           → 'var(--space-16)'
 *   tokens.radius['2xl']       → 'var(--radius-2xl)'
 *
 * Keep in step with the CSS files in this folder: tokens.test.ts fails when they drift apart.
 */
declare const tokens: {
    readonly color: {
        readonly brandDefault: "var(--brand-default)";
        readonly brandHover: "var(--brand-hover)";
        readonly brandTint: "var(--brand-tint)";
        readonly brandText: "var(--brand-text)";
        readonly onBrand: "var(--on-brand)";
        readonly brandGradient: "var(--brand-gradient)";
        readonly brandGradientHover: "var(--brand-gradient-hover)";
        readonly brandGradientPressed: "var(--brand-gradient-pressed)";
        readonly bgPage: "var(--bg-page)";
        readonly bgSurface: "var(--bg-surface)";
        readonly bgSunken: "var(--bg-sunken)";
        readonly bgInk: "var(--bg-ink)";
        readonly textPrimary: "var(--text-primary)";
        readonly textSecondary: "var(--text-secondary)";
        readonly textInverse: "var(--text-inverse)";
        readonly textInverseSecondary: "var(--text-inverse-secondary)";
        readonly borderSubtle: "var(--border-subtle)";
        readonly borderStrong: "var(--border-strong)";
        readonly focusRing: "var(--focus-ring)";
        readonly successDefault: "var(--success-default)";
        readonly successTint: "var(--success-tint)";
        readonly successText: "var(--success-text)";
        readonly errorDefault: "var(--error-default)";
        readonly errorTint: "var(--error-tint)";
        readonly errorText: "var(--error-text)";
        readonly warningDefault: "var(--warning-default)";
        readonly warningTint: "var(--warning-tint)";
        readonly warningText: "var(--warning-text)";
        readonly infoDefault: "var(--info-default)";
        readonly infoTint: "var(--info-tint)";
        readonly infoText: "var(--info-text)";
    };
    readonly glass: {
        readonly glassLight: "var(--glass-light)";
        readonly glassMedium: "var(--glass-medium)";
        readonly glassStrong: "var(--glass-strong)";
        readonly glassMenu: "var(--glass-menu)";
        readonly glassSheet: "var(--glass-sheet)";
        readonly glassCell: "var(--glass-cell)";
        readonly glassControl: "var(--glass-control)";
        readonly glassFill: "var(--glass-fill)";
        readonly glassFallback: "var(--glass-fallback)";
        readonly glassEdge: "var(--glass-edge)";
        readonly glassHairline: "var(--glass-hairline)";
        readonly glassScrim: "var(--glass-scrim)";
        readonly glassSelected: "var(--glass-selected)";
        readonly glassHover: "var(--glass-hover)";
        readonly glassPressed: "var(--glass-pressed)";
        readonly glassHoverDanger: "var(--glass-hover-danger)";
        readonly glassDark: "var(--glass-dark)";
        readonly glassEdgeDark: "var(--glass-edge-dark)";
        readonly glassControlDark: "var(--glass-control-dark)";
        readonly glassHairlineDark: "var(--glass-hairline-dark)";
        readonly glassFallbackDark: "var(--glass-fallback-dark)";
        readonly glassBlurDark: "var(--glass-blur-dark)";
        readonly glassShadowDark: "var(--glass-shadow-dark)";
        readonly glassSuccess: "var(--glass-success)";
        readonly glassError: "var(--glass-error)";
        readonly glassWarning: "var(--glass-warning)";
        readonly glassInfo: "var(--glass-info)";
        readonly glassBlurLight: "var(--glass-blur-light)";
        readonly glassBlurMedium: "var(--glass-blur-medium)";
        readonly glassBlurStrong: "var(--glass-blur-strong)";
        readonly glassBlurMenu: "var(--glass-blur-menu)";
        readonly glassShadowLight: "var(--glass-shadow-light)";
        readonly glassShadowMedium: "var(--glass-shadow-medium)";
        readonly glassShadowStrong: "var(--glass-shadow-strong)";
        readonly glassShadowMenu: "var(--glass-shadow-menu)";
        readonly glassShadowControl: "var(--glass-shadow-control)";
        readonly brandShadow: "var(--brand-shadow)";
        readonly brandShadowHover: "var(--brand-shadow-hover)";
        readonly brandShadowPressed: "var(--brand-shadow-pressed)";
        readonly glassRaised: "var(--glass-raised)";
        readonly glassRaisedHover: "var(--glass-raised-hover)";
        readonly glassRaisedRim: "var(--glass-raised-rim)";
        readonly glassRaisedShadow: "var(--glass-raised-shadow)";
        readonly glassOn: "var(--glass-on)";
        readonly glassOnHover: "var(--glass-on-hover)";
        readonly glassOnText: "var(--glass-on-text)";
        readonly tooltipFill: "var(--tooltip-fill)";
        readonly tooltipText: "var(--tooltip-text)";
        readonly tooltipShadow: "var(--tooltip-shadow)";
        readonly dangerGradient: "var(--danger-gradient)";
        readonly dangerGradientHover: "var(--danger-gradient-hover)";
        readonly dangerShadow: "var(--danger-shadow)";
    };
    readonly typography: {
        readonly fontSans: "var(--font-sans)";
        readonly weightRegular: "var(--weight-regular)";
        readonly weightMedium: "var(--weight-medium)";
        readonly weightSemibold: "var(--weight-semibold)";
        readonly weightBold: "var(--weight-bold)";
        readonly typeDisplay: "var(--type-display)";
        readonly typeDisplayTracking: "var(--type-display-tracking)";
        readonly typeTitleLarge: "var(--type-title-large)";
        readonly typeTitleLargeTracking: "var(--type-title-large-tracking)";
        readonly typeTitleSecondary: "var(--type-title-secondary)";
        readonly typeTitleSecondaryTracking: "var(--type-title-secondary-tracking)";
        readonly typeTitleActive: "var(--type-title-active)";
        readonly typeTitleActiveTracking: "var(--type-title-active-tracking)";
        readonly typeHeading18: "var(--type-heading-18)";
        readonly typeHeading18Tracking: "var(--type-heading-18-tracking)";
        readonly typeHeading16: "var(--type-heading-16)";
        readonly typeHeading16Tracking: "var(--type-heading-16-tracking)";
        readonly typeBodyRegular: "var(--type-body-regular)";
        readonly typeBodyMedium: "var(--type-body-medium)";
        readonly typeBodySemibold: "var(--type-body-semibold)";
        readonly typeBodyBold: "var(--type-body-bold)";
        readonly typeBodyTracking: "var(--type-body-tracking)";
        readonly typeLabelButton: "var(--type-label-button)";
        readonly typeLabelButtonTracking: "var(--type-label-button-tracking)";
        readonly typeRow: "var(--type-row)";
        readonly typeRowTracking: "var(--type-row-tracking)";
        readonly typeCaptionRegular: "var(--type-caption-regular)";
        readonly typeCaptionSemibold: "var(--type-caption-semibold)";
        readonly typeCaptionBold: "var(--type-caption-bold)";
        readonly typeSmall: "var(--type-small)";
        readonly typeLabelChip: "var(--type-label-chip)";
        readonly typeBadge: "var(--type-badge)";
        readonly typeMicro: "var(--type-micro)";
        readonly typeOtpDigit: "var(--type-otp-digit)";
        readonly typeMono: "var(--type-mono)";
    };
    readonly space: {
        readonly 4: "var(--space-4)";
        readonly 8: "var(--space-8)";
        readonly 12: "var(--space-12)";
        readonly 16: "var(--space-16)";
        readonly 20: "var(--space-20)";
        readonly 24: "var(--space-24)";
        readonly 32: "var(--space-32)";
        readonly 40: "var(--space-40)";
        readonly 48: "var(--space-48)";
        readonly 64: "var(--space-64)";
        readonly 96: "var(--space-96)";
        readonly touchTarget: "var(--touch-target)";
        readonly controlHeight: "var(--control-height)";
        readonly pageEdge: "var(--page-edge)";
        readonly contentMax: "var(--content-max)";
        readonly sidebarWidth: "var(--sidebar-width)";
        readonly tabBarSpace: "var(--tab-bar-space)";
        readonly popupMin: "var(--popup-min)";
        readonly popupMax: "var(--popup-max)";
        readonly safeTop: "var(--safe-top)";
        readonly safeRight: "var(--safe-right)";
        readonly safeBottom: "var(--safe-bottom)";
        readonly safeLeft: "var(--safe-left)";
    };
    readonly radius: {
        readonly sm: "var(--radius-sm)";
        readonly md: "var(--radius-md)";
        readonly lg: "var(--radius-lg)";
        readonly xl: "var(--radius-xl)";
        readonly '2xl': "var(--radius-2xl)";
        readonly '3xl': "var(--radius-3xl)";
        readonly full: "var(--radius-full)";
    };
    readonly motion: {
        readonly durationPress: "var(--duration-press)";
        readonly durationFade: "var(--duration-fade)";
        readonly durationSheet: "var(--duration-sheet)";
        readonly easeStandard: "var(--ease-standard)";
        readonly easeSheet: "var(--ease-sheet)";
        readonly sheetOffset: "var(--sheet-offset)";
    };
};
/** Name of any design token, without the leading `--`. */
type TokenName = 'brand-default' | 'brand-hover' | 'brand-tint' | 'brand-text' | 'on-brand' | 'brand-gradient' | 'brand-gradient-hover' | 'brand-gradient-pressed' | 'bg-page' | 'bg-surface' | 'bg-sunken' | 'bg-ink' | 'text-primary' | 'text-secondary' | 'text-inverse' | 'text-inverse-secondary' | 'border-subtle' | 'border-strong' | 'focus-ring' | 'success-default' | 'success-tint' | 'success-text' | 'error-default' | 'error-tint' | 'error-text' | 'warning-default' | 'warning-tint' | 'warning-text' | 'info-default' | 'info-tint' | 'info-text' | 'glass-light' | 'glass-medium' | 'glass-strong' | 'glass-menu' | 'glass-sheet' | 'glass-cell' | 'glass-control' | 'glass-fill' | 'glass-fallback' | 'glass-edge' | 'glass-hairline' | 'glass-scrim' | 'glass-selected' | 'glass-hover' | 'glass-pressed' | 'glass-hover-danger' | 'glass-dark' | 'glass-edge-dark' | 'glass-control-dark' | 'glass-hairline-dark' | 'glass-fallback-dark' | 'glass-blur-dark' | 'glass-shadow-dark' | 'glass-success' | 'glass-error' | 'glass-warning' | 'glass-info' | 'glass-blur-light' | 'glass-blur-medium' | 'glass-blur-strong' | 'glass-blur-menu' | 'glass-shadow-light' | 'glass-shadow-medium' | 'glass-shadow-strong' | 'glass-shadow-menu' | 'glass-shadow-control' | 'brand-shadow' | 'brand-shadow-hover' | 'brand-shadow-pressed' | 'glass-raised' | 'glass-raised-hover' | 'glass-raised-rim' | 'glass-raised-shadow' | 'glass-on' | 'glass-on-hover' | 'glass-on-text' | 'tooltip-fill' | 'tooltip-text' | 'tooltip-shadow' | 'danger-gradient' | 'danger-gradient-hover' | 'danger-shadow' | 'font-sans' | 'weight-regular' | 'weight-medium' | 'weight-semibold' | 'weight-bold' | 'type-display' | 'type-display-tracking' | 'type-title-large' | 'type-title-large-tracking' | 'type-title-secondary' | 'type-title-secondary-tracking' | 'type-title-active' | 'type-title-active-tracking' | 'type-heading-18' | 'type-heading-18-tracking' | 'type-heading-16' | 'type-heading-16-tracking' | 'type-body-regular' | 'type-body-medium' | 'type-body-semibold' | 'type-body-bold' | 'type-body-tracking' | 'type-label-button' | 'type-label-button-tracking' | 'type-row' | 'type-row-tracking' | 'type-caption-regular' | 'type-caption-semibold' | 'type-caption-bold' | 'type-small' | 'type-label-chip' | 'type-badge' | 'type-micro' | 'type-otp-digit' | 'type-mono' | 'space-4' | 'space-8' | 'space-12' | 'space-16' | 'space-20' | 'space-24' | 'space-32' | 'space-40' | 'space-48' | 'space-64' | 'space-96' | 'touch-target' | 'control-height' | 'page-edge' | 'content-max' | 'sidebar-width' | 'tab-bar-space' | 'popup-min' | 'popup-max' | 'safe-top' | 'safe-right' | 'safe-bottom' | 'safe-left' | 'radius-sm' | 'radius-md' | 'radius-lg' | 'radius-xl' | 'radius-2xl' | 'radius-3xl' | 'radius-full' | 'duration-press' | 'duration-fade' | 'duration-sheet' | 'ease-standard' | 'ease-sheet' | 'sheet-offset';
/** `cssVar('brand-default')` → `'var(--brand-default)'`. Pass a fallback for the second argument. */
declare const cssVar: (name: TokenName, fallback?: string) => string;
/** The token's current value, e.g. `'#6ec531'`. Useful for canvas, charts or meta theme-color. */
declare const readToken: (name: TokenName, element?: Element) => string;

export { AppShell, Avatar, CallRow, Checkbox, CodeInput, ConfirmProvider, ContactRow, DialogIcon, DropArea, EmptyState, Glass, GlassAlert, GlassBadge, GlassButton, GlassCalendar, GlassDatePicker, GlassDialog, GlassIconButton, GlassInput, GlassNote, GlassPopover, GlassSidebar, GlassSlider, GlassSwitch, GlassTabBar, GlassToast, GroupAvatar, GroupRow, GroupedList, ListRow, Logo, MemberRow, MenuItem, MenuSeparator, MessageBox, PersonShortcut, PickRow, PicturePicker, ProgressBar, QrCode, RadioButton, RadioGroup, SegmentedControl, SelectMark, Skeleton, SkeletonList, TabBarTablet, ThemeSwitcher, ThrowFileArea, ThrowTarget, ThrowableFile, ThrownFile, Toaster, Tooltip, Typography, Wallpaper, addDays, addMonths, cssVar, formatFileSize, getStoredTheme, getToday, initTheme, readToken, resolveTheme, setTheme, toDate, toDateKey, toast, tokens, useConfirm, useFocusTrap, useMediaQuery, useTheme };
export type { AppShellProps, AvatarPicture, AvatarProps, CalendarTexts, CallRowProps, CheckboxProps, ChoiceProps, ChoiceSize, CodeInputProps, ConfirmOptions, ContactRowProps, DateRange, DropAreaProps, EmptyStateProps, FileRejectReason, GlassAlertProps, GlassBadgeProps, GlassBadgeTone, GlassButtonProps, GlassButtonSize, GlassButtonVariant, GlassCalendarProps, GlassDatePickerProps, GlassDialogProps, GlassDialogReason, GlassDialogSize, GlassDialogStatus, GlassElement, GlassIconButtonProps, GlassIconButtonSize, GlassIconButtonTooltipSide, GlassIconButtonVariant, GlassInputElement, GlassInputOption, GlassInputProps, GlassInputSize, GlassInputVariant, GlassNoteProps, GlassNoteTone, GlassPadding, GlassPopoverAlign, GlassPopoverProps, GlassPopoverReason, GlassPopoverSide, GlassProps, GlassRadius, GlassSidebarProps, GlassSliderProps, GlassSwitchProps, GlassTabBarProps, GlassToastProps, GlassVariant, GroupAvatarProps, GroupRowProps, GroupedListProps, ListRowProps, LogoProps, MemberRowProps, MenuItemProps, MessageBoxProps, NavigationItem, NavigationProps, PersonShortcutProps, PickRowProps, PicturePickerProps, Presence, ProgressBarProps, QrCodeProps, RadioButtonProps, RadioGroupProps, RadioOption, RejectedFile, ResolvedTheme, SegmentedControlProps, SegmentedOption, SelectMarkProps, SkeletonListProps, SkeletonProps, TabBarTabletProps, Theme, ThemeSwitcherProps, ThrowFileAreaProps, ThrowTargetProps, ThrowTransfer, ThrowableFileProps, ThrownFileProps, ToastAction, ToastOptions, ToastPosition, ToastTone, ToasterProps, TokenName, TooltipAlign, TooltipProps, TooltipSide, TypographyColor, TypographyProps, TypographyVariant, WallpaperProps, WallpaperVariant };
