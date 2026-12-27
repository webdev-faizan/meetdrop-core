import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Checkbox } from './Checkbox';

describe('Checkbox', () => {
  afterEach(cleanup);

  it('toggles from its label and reports the new state', () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox label="I agree" onCheckedChange={onCheckedChange} />);
    fireEvent.click(screen.getByText('I agree'));
    expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(true);
    expect(
      screen.getByRole<HTMLInputElement>('checkbox', { name: 'I agree' })
        .checked,
    ).toBe(true);
  });

  it('supports the partly checked state', () => {
    render(<Checkbox label="All files" indeterminate />);
    expect(screen.getByRole<HTMLInputElement>('checkbox').indeterminate).toBe(
      true,
    );
  });

  it('connects the error to the checkbox', () => {
    render(<Checkbox label="I agree" error="Please agree first" />);
    const checkbox = screen.getByRole('checkbox', { name: 'I agree' });
    const id = checkbox.getAttribute('aria-describedby') ?? '';
    expect(checkbox.getAttribute('aria-invalid')).toBe('true');
    expect(document.getElementById(id)?.textContent).toBe('Please agree first');
  });
});
