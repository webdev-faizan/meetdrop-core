import {
  forwardRef,
  useId,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { CalendarDays } from 'lucide-react';
import { GlassButton } from '../GlassButton';
import inputStyles from '../GlassInput/GlassInput.module.css';
import { getFieldIds, InputFrame } from '../GlassInput/InputFrame';
import { useControllableValue } from '../GlassInput/useControllableValue';
import { GlassPopover } from '../GlassPopover';
import { DEFAULT_TEXTS } from './calendarTexts';
import { countDays, isDateKey, toDate } from './dateUtils';
import { GlassCalendar } from './GlassCalendar';
import type {
  DateRange,
  GlassCalendarProps,
  GlassDatePickerProps,
} from './GlassCalendar.types';
import styles from './GlassCalendar.module.css';

const EMPTY_RANGE: DateRange = { from: '', to: '' };

export const GlassDatePicker = forwardRef<
  HTMLButtonElement,
  GlassDatePickerProps
>(
  (
    {
      id,
      name,
      label,
      helperText,
      error,
      placeholder,
      size,
      startIcon,
      endIcon,
      clearable = false,
      loading = false,
      disabled = false,
      readOnly = false,
      required = false,
      className,
      'aria-label': ariaLabel,
      mode = 'single',
      value: valueProp,
      defaultValue,
      onValueChange,
      formatDate,
      onOpenChange,
      texts: textsProp,
      locale,
      ...calendarProps
    },
    ref,
  ) => {
    const generatedId = useId();
    const controlId = id ?? generatedId;
    const ids = getFieldIds(controlId);
    const controlRef = useRef<HTMLButtonElement>(null);
    const fieldRef = useRef<HTMLDivElement>(null);
    const texts = { ...DEFAULT_TEXTS, ...textsProp };
    const isRange = mode === 'range';
    const isLocked = disabled || readOnly;

    useImperativeHandle(ref, () => controlRef.current as HTMLButtonElement, []);

    const [value, setValue] = useControllableValue<string | DateRange>(
      valueProp,
      defaultValue ?? (isRange ? EMPTY_RANGE : ''),
    );
    const [open, setOpen] = useState(false);
    const [draft, setDraft] = useState<DateRange>(EMPTY_RANGE);

    const changeOpen = (next: boolean, returnFocus = false) => {
      if (next === open || (next && isLocked)) return;
      if (next && typeof value !== 'string') setDraft(value);
      setOpen(next);
      onOpenChange?.(next);
      if (returnFocus) controlRef.current?.focus({ preventScroll: true });
    };

    const commit = (next: string | DateRange) => {
      setValue(next);
      (onValueChange as ((value: string | DateRange) => void) | undefined)?.(
        next,
      );
    };

    const format = (key: string) =>
      formatDate?.(toDate(key)) ??
      new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(
        toDate(key),
      );

    const formatRange = ({ from, to }: DateRange) => {
      if (!isDateKey(from)) return '';
      if (!isDateKey(to)) return format(from);
      if (from === to) return format(from);
      if (formatDate) return `${format(from)} – ${format(to)}`;
      return new Intl.DateTimeFormat(locale, {
        dateStyle: 'medium',
      }).formatRange(toDate(from), toDate(to));
    };

    const getDisplayValue = () => {
      if (typeof value !== 'string') return formatRange(value);
      return isDateKey(value) ? format(value) : '';
    };

    const getSummary = () => {
      if (!draft.from) return texts.pickStart;
      if (!draft.to) return texts.pickEnd;
      return texts.days(countDays(draft.from, draft.to));
    };

    const displayValue = getDisplayValue();
    const hasMessage = Boolean(helperText || (error && error !== true));

    const calendarOwnProps = {
      ...calendarProps,
      mode,
      value: isRange ? draft : value,
      onValueChange: (next: string | DateRange) => {
        if (typeof next !== 'string') {
          setDraft(next);
          return;
        }
        commit(next);
        changeOpen(false, true);
      },
    } as GlassCalendarProps;

    const hiddenValues =
      typeof value === 'string'
        ? { [`${name}`]: value }
        : { [`${name}From`]: value.from, [`${name}To`]: value.to };

    return (
      <>
        <InputFrame
          controlId={controlId}
          label={label}
          helperText={helperText}
          error={error}
          size={size}
          startIcon={startIcon}
          endIcon={endIcon}
          loading={loading}
          disabled={disabled}
          required={required}
          className={className}
          fieldRef={fieldRef}
          open={open}
          pointer={!isLocked}
          indicator={<CalendarDays size={20} aria-hidden />}
          onClear={
            clearable && displayValue && !isLocked
              ? () => {
                  commit(isRange ? EMPTY_RANGE : '');
                  setDraft(EMPTY_RANGE);
                  controlRef.current?.focus();
                }
              : undefined
          }
          onFieldClick={() => changeOpen(!open, open)}
        >
          <button
            ref={controlRef}
            id={controlId}
            type="button"
            className={`${inputStyles.control} ${styles.control}`}
            disabled={disabled}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-label={
              ariaLabel && [ariaLabel, displayValue].filter(Boolean).join(', ')
            }
            aria-labelledby={
              label && !ariaLabel ? `${ids.label} ${controlId}` : undefined
            }
            aria-describedby={hasMessage ? ids.message : undefined}
          >
            {displayValue || (
              <span className={inputStyles.placeholder}>
                {placeholder ?? texts.chooseDate}
              </span>
            )}
          </button>
        </InputFrame>

        {name &&
          !disabled &&
          Object.entries(hiddenValues).map(([key, hiddenValue]) => (
            <input key={key} type="hidden" name={key} value={hiddenValue} />
          ))}

        <GlassPopover
          label={texts.chooseDate}
          anchorRef={fieldRef}
          open={open}
          autoFocus={false}
          onOpenChange={(next, reason) =>
            changeOpen(next, reason === 'escape' || reason === 'select')
          }
        >
          <GlassCalendar
            {...calendarOwnProps}
            locale={locale}
            texts={textsProp}
            autoFocus
          />

          {isRange && (
            <div className={styles.footer}>
              <span className={styles.summary} aria-live="polite">
                {getSummary()}
              </span>
              {draft.from && (
                <GlassButton
                  variant="text"
                  size="small"
                  onClick={() => setDraft(EMPTY_RANGE)}
                >
                  {texts.clear}
                </GlassButton>
              )}
              <GlassButton
                size="small"
                disabled={Boolean(draft.from) !== Boolean(draft.to)}
                onClick={() => {
                  commit(draft);
                  changeOpen(false, true);
                }}
              >
                {texts.done}
              </GlassButton>
            </div>
          )}
        </GlassPopover>
      </>
    );
  },
);

GlassDatePicker.displayName = 'GlassDatePicker';
