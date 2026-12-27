import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { GlassButton } from '../GlassButton';
import { GlassIconButton } from '../GlassIconButton';
import { useControllableValue } from '../GlassInput/useControllableValue';
import { DEFAULT_TEXTS } from './calendarTexts';
import {
  addDays,
  addMonths,
  endOfMonth,
  getLocaleWeekStart,
  getToday,
  getWeekdayOffset,
  getWeeks,
  isDateKey,
  isSameMonth,
  startOfMonth,
  toDate,
} from './dateUtils';
import type { DateRange, GlassCalendarProps } from './GlassCalendar.types';
import styles from './GlassCalendar.module.css';

const toRange = (value: string | DateRange): DateRange => {
  const range = typeof value === 'string' ? { from: value, to: value } : value;
  return {
    from: isDateKey(range.from) ? range.from : '',
    to: isDateKey(range.to) ? range.to : '',
  };
};

export const GlassCalendar = ({
  mode = 'single',
  value: valueProp,
  defaultValue,
  onValueChange,
  presets = [],
  min,
  max,
  disableFuture = false,
  disablePast = false,
  isDateDisabled,
  locale,
  weekStartsOn,
  texts: textsProp,
  autoFocus = false,
  className,
  'aria-label': ariaLabel,
}: GlassCalendarProps) => {
  const today = getToday();
  const texts = { ...DEFAULT_TEXTS, ...textsProp };
  const isRange = mode === 'range';
  const weekStart = weekStartsOn ?? getLocaleWeekStart(locale);

  const minDate = [min, disablePast ? today : '']
    .filter(isDateKey)
    .sort()
    .pop();
  const maxDate = [max, disableFuture ? today : ''].filter(isDateKey).sort()[0];

  const clampDate = (date: string) => {
    if (minDate && date < minDate) return minDate;
    if (maxDate && date > maxDate) return maxDate;
    return date;
  };

  const isDisabled = (date: string) =>
    clampDate(date) !== date || Boolean(isDateDisabled?.(date));

  const [value, setValue] = useControllableValue<string | DateRange>(
    valueProp,
    defaultValue ?? (isRange ? { from: '', to: '' } : ''),
  );
  const { from, to } = toRange(value);

  const [focusedDate, setFocusedDate] = useState(() =>
    clampDate(from || today),
  );
  const [month, setMonth] = useState(() => startOfMonth(focusedDate));
  const [hoveredDate, setHoveredDate] = useState('');
  const [view, setView] = useState<'days' | 'months'>('days');
  const gridRef = useRef<HTMLDivElement>(null);
  const shouldFocusRef = useRef(autoFocus);

  const formats = useMemo(
    () => ({
      title: new Intl.DateTimeFormat(locale, {
        month: 'long',
        year: 'numeric',
      }),
      year: new Intl.DateTimeFormat(locale, { year: 'numeric' }),
      month: new Intl.DateTimeFormat(locale, { month: 'short' }),
      weekday: new Intl.DateTimeFormat(locale, { weekday: 'short' }),
      weekdayLong: new Intl.DateTimeFormat(locale, { weekday: 'long' }),
      day: new Intl.DateTimeFormat(locale, { day: 'numeric' }),
      full: new Intl.DateTimeFormat(locale, { dateStyle: 'full' }),
    }),
    [locale],
  );

  const weeks = getWeeks(month, weekStart);
  const tabbableDate = isSameMonth(focusedDate, month)
    ? focusedDate
    : (weeks.flat().find(date => date && !isDisabled(date)) ?? month);

  useEffect(() => {
    if (!shouldFocusRef.current || view !== 'days') return;
    shouldFocusRef.current = false;
    gridRef.current
      ?.querySelector<HTMLElement>(`[data-date="${tabbableDate}"]`)
      ?.focus({ preventScroll: true });
  }, [tabbableDate, view]);

  const commit = (next: string | DateRange) => {
    setValue(next);
    (onValueChange as ((value: string | DateRange) => void) | undefined)?.(
      next,
    );
  };

  const selectDate = (date: string) => {
    if (isDisabled(date)) return;
    setFocusedDate(date);

    if (!isRange) commit(date);
    else if (!from || to) commit({ from: date, to: '' });
    else commit(date < from ? { from: date, to: from } : { from, to: date });
  };

  const selectPreset = (preset: string | DateRange) => {
    const target = clampDate(toRange(preset).from || today);
    setFocusedDate(target);
    setMonth(startOfMonth(target));
    setView('days');
    commit(preset);
  };

  const moveFocus = (date: string) => {
    const target = clampDate(date);
    shouldFocusRef.current = true;
    setFocusedDate(target);
    setMonth(startOfMonth(target));
  };

  const handleKeyDown = (event: KeyboardEvent, date: string) => {
    const offset = getWeekdayOffset(date, weekStart);
    const pageSize = event.shiftKey ? 12 : 1;
    const targets: Record<string, () => string> = {
      ArrowLeft: () => addDays(date, -1),
      ArrowRight: () => addDays(date, 1),
      ArrowUp: () => addDays(date, -7),
      ArrowDown: () => addDays(date, 7),
      Home: () => addDays(date, -offset),
      End: () => addDays(date, 6 - offset),
      PageUp: () => addMonths(date, -pageSize),
      PageDown: () => addMonths(date, pageSize),
    };
    const getTarget = targets[event.key];
    if (!getTarget) return;
    event.preventDefault();
    moveFocus(getTarget());
  };

  const previewDate =
    isRange && from && !to && hoveredDate && !isDisabled(hoveredDate)
      ? hoveredDate
      : '';
  const [rangeStart, rangeEnd] =
    previewDate && previewDate < from
      ? [previewDate, from]
      : [from, to || previewDate || from];

  const getRangeClass = (date: string) => {
    if (!isRange || !from || rangeStart === rangeEnd) return '';
    if (date === rangeStart) return styles.rangeStart;
    if (date === rangeEnd) return styles.rangeEnd;
    return date > rangeStart && date < rangeEnd ? styles.rangeMiddle : '';
  };

  const step = view === 'days' ? 1 : 12;
  const previousMonth = addMonths(month, -step);
  const nextMonth = addMonths(month, step);
  const previousEnd =
    view === 'days'
      ? endOfMonth(previousMonth)
      : `${previousMonth.slice(0, 4)}-12-31`;
  const nextStart =
    view === 'days' ? nextMonth : `${nextMonth.slice(0, 4)}-01-01`;

  return (
    <div
      role="group"
      aria-label={ariaLabel ?? texts.chooseDate}
      className={[styles.calendar, className].filter(Boolean).join(' ')}
    >
      {presets.length > 0 && (
        <div className={styles.presets}>
          {presets.map(preset => {
            const range = toRange(preset.value);
            return (
              <GlassButton
                key={preset.label}
                variant="outline"
                size="small"
                selected={
                  Boolean(from) && range.from === from && range.to === to
                }
                onClick={() => selectPreset(preset.value)}
              >
                {preset.label}
              </GlassButton>
            );
          })}
        </div>
      )}

      <div className={styles.header}>
        <GlassIconButton
          variant="text"
          size="small"
          label={view === 'days' ? texts.previousMonth : texts.previousYear}
          tooltip={false}
          disabled={Boolean(minDate && previousEnd < minDate)}
          onClick={() => setMonth(previousMonth)}
        >
          <ChevronLeft />
        </GlassIconButton>

        <button
          type="button"
          className={styles.title}
          aria-expanded={view === 'months'}
          title={texts.chooseMonth}
          onClick={() => setView(view === 'days' ? 'months' : 'days')}
        >
          <span aria-live="polite">
            {formats[view === 'days' ? 'title' : 'year'].format(toDate(month))}
          </span>
          <ChevronDown
            size={16}
            className={view === 'months' ? styles.titleOpen : undefined}
            aria-hidden
          />
        </button>

        <GlassIconButton
          variant="text"
          size="small"
          label={view === 'days' ? texts.nextMonth : texts.nextYear}
          tooltip={false}
          disabled={Boolean(maxDate && nextStart > maxDate)}
          onClick={() => setMonth(nextMonth)}
        >
          <ChevronRight />
        </GlassIconButton>
      </div>

      {view === 'months' ? (
        <div className={styles.months}>
          {Array.from({ length: 12 }, (_, index) => {
            const date = `${month.slice(0, 4)}-${String(index + 1).padStart(2, '0')}-01`;
            const isOutside =
              Boolean(minDate && endOfMonth(date) < minDate) ||
              Boolean(maxDate && date > maxDate);

            return (
              <button
                key={date}
                type="button"
                className={`${styles.month} ${
                  isSameMonth(date, month) ? styles.selected : ''
                }`}
                disabled={isOutside}
                aria-pressed={isSameMonth(date, month)}
                onClick={() => {
                  shouldFocusRef.current = true;
                  setFocusedDate(clampDate(date));
                  setMonth(date);
                  setView('days');
                }}
              >
                {formats.month.format(toDate(date))}
              </button>
            );
          })}
        </div>
      ) : (
        <div
          ref={gridRef}
          role="grid"
          aria-label={formats.title.format(toDate(month))}
          aria-multiselectable={isRange || undefined}
          className={styles.grid}
          onPointerLeave={() => setHoveredDate('')}
        >
          <div role="row" className={styles.row}>
            {Array.from({ length: 7 }, (_, index) => {
              const date = new Date(2023, 0, 1 + weekStart + index);
              return (
                <span
                  key={index}
                  role="columnheader"
                  aria-label={formats.weekdayLong.format(date)}
                  className={styles.weekday}
                >
                  {formats.weekday.format(date)}
                </span>
              );
            })}
          </div>

          {weeks.map((week, weekIndex) => (
            <div key={weekIndex} role="row" className={styles.row}>
              {week.map((date, dayIndex) => {
                if (!date) {
                  return (
                    <span
                      key={dayIndex}
                      role="gridcell"
                      className={styles.cell}
                    />
                  );
                }

                const isEdge = date === from || date === to;
                const rangeClass = getRangeClass(date);

                return (
                  <span
                    key={date}
                    role="gridcell"
                    aria-selected={
                      isEdge || Boolean(to && date > from && date < to)
                    }
                    className={`${styles.cell} ${rangeClass}`}
                  >
                    <button
                      type="button"
                      data-date={date}
                      tabIndex={date === tabbableDate ? 0 : -1}
                      aria-label={formats.full.format(toDate(date))}
                      aria-current={date === today ? 'date' : undefined}
                      aria-disabled={isDisabled(date) || undefined}
                      className={[
                        styles.day,
                        isEdge && styles.selected,
                        date === today && styles.today,
                        isDisabled(date) && styles.disabled,
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      onClick={() => selectDate(date)}
                      onKeyDown={event => handleKeyDown(event, date)}
                      onPointerEnter={event => {
                        if (event.pointerType !== 'touch') setHoveredDate(date);
                      }}
                    >
                      {formats.day.format(toDate(date))}
                    </button>
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
