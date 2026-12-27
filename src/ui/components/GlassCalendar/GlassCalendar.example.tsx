/**
 * GlassCalendar / GlassDatePicker examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState } from 'react';
import { CalendarClock } from 'lucide-react';
import {
  ExampleSection as Section,
  ExampleValue,
  exampleGrid,
} from '../ExampleSection.example';
import { addDays, addMonths, getToday, toDate } from './dateUtils';
import { GlassCalendar } from './GlassCalendar';
import { GlassDatePicker } from './GlassDatePicker';
import type { DateRange } from './GlassCalendar.types';

const today = getToday();
const isWeekend = (date: string) => [0, 6].includes(toDate(date).getDay());

const column = { display: 'grid', gap: 'var(--space-8)', alignContent: 'start' } as const;

/** Controlled single date. */
const SingleCalendarDemo = () => {
  const [date, setDate] = useState(today);

  return (
    <div style={column}>
      <GlassCalendar aria-label="Session date" value={date} onValueChange={setDate} />
      <ExampleValue>value = "{date}"</ExampleValue>
    </div>
  );
};

/** Controlled range with presets. */
const RangeCalendarDemo = () => {
  const [range, setRange] = useState<DateRange>({ from: today, to: addDays(today, 4) });

  return (
    <div style={column}>
      <GlassCalendar
        mode="range"
        aria-label="Keep files between"
        value={range}
        onValueChange={setRange}
        presets={[
          { label: 'Next 7 days', value: { from: today, to: addDays(today, 6) } },
          { label: 'Next 30 days', value: { from: today, to: addDays(today, 29) } },
        ]}
      />
      <ExampleValue>value = {JSON.stringify(range)}</ExampleValue>
    </div>
  );
};

/** Controlled date picker inside a form-like field. */
const DatePickerDemo = () => {
  const [date, setDate] = useState('');

  return (
    <div style={column}>
      <GlassDatePicker
        label="Schedule call"
        placeholder="Pick a date"
        helperText="Future dates only"
        disablePast
        clearable
        value={date}
        onValueChange={setDate}
        presets={[
          { label: 'Today', value: today },
          { label: 'Tomorrow', value: addDays(today, 1) },
          { label: 'Next week', value: addDays(today, 7) },
        ]}
      />
      <ExampleValue>value = "{date}"</ExampleValue>
    </div>
  );
};

const RangePickerDemo = () => {
  const [range, setRange] = useState<DateRange>({ from: '', to: '' });

  return (
    <div style={column}>
      <GlassDatePicker
        mode="range"
        label="Session history"
        placeholder="Pick a range"
        disableFuture
        clearable
        value={range}
        onValueChange={setRange}
      />
      <ExampleValue>value = {JSON.stringify(range)}</ExampleValue>
    </div>
  );
};

export const GlassCalendarExample = () => (
  <>
    <Section title="GlassCalendar — single & range">
      <div style={exampleGrid}>
        <SingleCalendarDemo />
        <RangeCalendarDemo />
      </div>
    </Section>

    <Section title="GlassCalendar — limits & disabled dates">
      <div style={exampleGrid}>
        <GlassCalendar
          aria-label="Within next two months"
          min={today}
          max={addMonths(today, 2)}
          defaultValue={addDays(today, 3)}
        />
        <GlassCalendar aria-label="Weekdays only" isDateDisabled={isWeekend} disablePast />
        <GlassCalendar aria-label="Past dates only" disableFuture defaultValue={addDays(today, -2)} />
      </div>
    </Section>

    <Section title="GlassCalendar — locale, week start & texts">
      <div style={exampleGrid}>
        <GlassCalendar aria-label="French calendar" locale="fr-FR" />
        <GlassCalendar aria-label="Week starts Sunday" weekStartsOn={0} />
        <GlassCalendar
          mode="range"
          aria-label="Custom texts"
          texts={{
            pickStart: 'When does sharing start?',
            pickEnd: 'When does it end?',
            days: count => `${count} ${count === 1 ? 'night' : 'nights'}`,
          }}
        />
      </div>
    </Section>

    <Section title="GlassDatePicker — fields">
      <div style={exampleGrid}>
        <DatePickerDemo />
        <RangePickerDemo />
        <GlassDatePicker
          label="Custom format & icon"
          startIcon={<CalendarClock />}
          defaultValue={today}
          formatDate={date =>
            date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long' })
          }
        />
      </div>
    </Section>

    <Section title="GlassDatePicker — sizes & states">
      <div style={exampleGrid}>
        <GlassDatePicker label="Large" size="large" />
        <GlassDatePicker label="Medium" size="medium" />
        <GlassDatePicker label="Small" size="small" />
        <GlassDatePicker label="Required" required />
        <GlassDatePicker label="Error" error="Pick a date to continue" />
        <GlassDatePicker label="Loading" loading defaultValue={today} />
        <GlassDatePicker label="Disabled" disabled defaultValue={today} />
        <GlassDatePicker label="Read only" readOnly defaultValue={today} />
      </div>
    </Section>
  </>
);
