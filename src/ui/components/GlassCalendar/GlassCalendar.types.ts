import type { GlassInputBaseProps } from '../GlassInput/GlassInput.types';

export interface DateRange {
  from: string;
  to: string;
}

export interface CalendarTexts {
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
  presets?: { label: string; value: string }[];
}

interface RangeValueProps {
  mode: 'range';
  value?: DateRange;
  defaultValue?: DateRange;
  onValueChange?: (value: DateRange) => void;
  presets?: { label: string; value: DateRange }[];
}

interface CalendarOwnProps extends CalendarBaseProps {
  autoFocus?: boolean;
  className?: string;
  'aria-label'?: string;
}

export type GlassCalendarProps = CalendarOwnProps &
  (SingleValueProps | RangeValueProps);

interface DatePickerOwnProps extends CalendarBaseProps, GlassInputBaseProps {
  formatDate?: (date: Date) => string;
  onOpenChange?: (open: boolean) => void;
}

export type GlassDatePickerProps = DatePickerOwnProps &
  (SingleValueProps | RangeValueProps);
