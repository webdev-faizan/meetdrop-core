import type { CalendarTexts } from './GlassCalendar.types';

export const DEFAULT_TEXTS: CalendarTexts = {
  previousMonth: 'Previous month',
  nextMonth: 'Next month',
  previousYear: 'Previous year',
  nextYear: 'Next year',
  chooseMonth: 'Choose month and year',
  chooseDate: 'Choose date',
  pickStart: 'Pick a start date',
  pickEnd: 'Pick an end date',
  days: count => `${count} ${count === 1 ? 'day' : 'days'}`,
  clear: 'Clear',
  done: 'Done',
};
