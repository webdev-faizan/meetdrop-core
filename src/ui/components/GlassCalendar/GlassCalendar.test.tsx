import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { addMonths, countDays, getWeeks, isDateKey } from './dateUtils';
import { GlassCalendar } from './GlassCalendar';
import type { DateRange } from './GlassCalendar.types';
import { GlassDatePicker } from './GlassDatePicker';

const day = (date: string) =>
  document.querySelector<HTMLElement>(`[data-date="${date}"]`) as HTMLElement;
const button = (name: string | RegExp) =>
  screen.getByRole('button', { name, hidden: true });

afterEach(cleanup);

describe('date helpers', () => {
  it('handles short months, leap years and broken dates', () => {
    expect(addMonths('2024-01-31', 1)).toBe('2024-02-29');
    expect(addMonths('2026-12-15', 1)).toBe('2027-01-15');
    expect(countDays('2026-12-27', '2027-01-02')).toBe(7);
    expect(isDateKey('2026-02-30')).toBe(false);
    expect(getWeeks('2026-12-01', 0)[0]?.[2]).toBe('2026-12-01');
  });
});

describe('GlassCalendar', () => {
  it('picks one date and blocks dates outside the limits', () => {
    const onValueChange = vi.fn();
    render(
      <GlassCalendar
        locale="en"
        defaultValue="2026-12-10"
        min="2026-12-05"
        max="2026-12-20"
        onValueChange={onValueChange}
      />,
    );
    fireEvent.click(day('2026-12-21'));
    fireEvent.click(day('2026-12-12'));
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('2026-12-12');
    expect(day('2026-12-21').getAttribute('aria-disabled')).toBe('true');
  });

  it('picks a range in either direction', () => {
    const Range = () => {
      const [range, setRange] = useState<DateRange>({
        from: '2026-12-01',
        to: '2026-12-02',
      });
      return (
        <>
          <GlassCalendar
            mode="range"
            locale="en"
            value={range}
            onValueChange={setRange}
          />
          <output>{`${range.from}/${range.to}`}</output>
        </>
      );
    };
    render(<Range />);
    fireEvent.click(day('2026-12-20'));
    expect(screen.getByRole('status').textContent).toBe('2026-12-20/');
    fireEvent.click(day('2026-12-14'));
    expect(screen.getByRole('status').textContent).toBe(
      '2026-12-14/2026-12-20',
    );
  });

  it('moves between months with the keyboard', () => {
    render(<GlassCalendar locale="en" defaultValue="2026-12-30" />);
    day('2026-12-30').focus();
    fireEvent.keyDown(day('2026-12-30'), { key: 'ArrowDown' });
    expect(document.activeElement).toBe(day('2027-01-06'));
    fireEvent.keyDown(day('2027-01-06'), { key: 'PageUp' });
    expect(document.activeElement).toBe(day('2026-12-06'));
  });

  it('jumps to another month and year', () => {
    render(<GlassCalendar locale="en" defaultValue="2026-12-10" />);
    fireEvent.click(button(/December 2026/));
    fireEvent.click(button('Previous year'));
    fireEvent.click(button('Mar'));
    expect(day('2025-03-15')).not.toBeNull();
  });
});

describe('GlassDatePicker', () => {
  it('shows the date, saves the new one and closes', () => {
    const onValueChange = vi.fn();
    render(
      <GlassDatePicker
        label="Date"
        locale="en"
        defaultValue="2026-12-10"
        onValueChange={onValueChange}
      />,
    );
    const field = button(/^Date/);
    expect(field.textContent).toBe('Dec 10, 2026');
    fireEvent.click(field);
    fireEvent.click(day('2026-12-15'));
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('2026-12-15');
    expect(field.textContent).toBe('Dec 15, 2026');
    expect(day('2026-12-15')).toBeNull();
    expect(document.activeElement).toBe(field);
  });

  it('saves a range only after Done', () => {
    const onValueChange = vi.fn();
    render(
      <GlassDatePicker
        mode="range"
        label="Dates"
        locale="en"
        defaultValue={{ from: '2026-12-01', to: '2026-12-02' }}
        onValueChange={onValueChange}
      />,
    );
    fireEvent.click(button(/^Dates/));
    fireEvent.click(day('2026-12-05'));
    fireEvent.click(day('2026-12-08'));
    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByText('4 days')).toBeTruthy();
    fireEvent.click(button('Done'));
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith({
      from: '2026-12-05',
      to: '2026-12-08',
    });
  });
});
