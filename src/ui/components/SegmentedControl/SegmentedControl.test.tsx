import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SegmentedControl } from './SegmentedControl';

describe('SegmentedControl', () => {
  afterEach(cleanup);

  it('selects one option at a time', () => {
    const onValueChange = vi.fn();
    render(
      <SegmentedControl
        label="Link works for"
        options={[
          { value: '5', label: '5 min' },
          { value: '30', label: '30 min' },
        ]}
        onValueChange={onValueChange}
      />,
    );
    const radio = (name: string) =>
      screen.getByRole<HTMLInputElement>('radio', { name });
    expect(radio('5 min').checked).toBe(true);
    fireEvent.click(radio('30 min'));
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('30');
    expect(radio('5 min').checked).toBe(false);
    expect(
      screen.getByRole('radiogroup', { name: 'Link works for' }),
    ).toBeTruthy();
  });
});
