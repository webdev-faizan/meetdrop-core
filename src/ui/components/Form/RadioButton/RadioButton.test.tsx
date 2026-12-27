import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { RadioButton } from './RadioButton';
import { RadioGroup } from './RadioGroup';

const options = [
  { value: '5', label: '5 min' },
  { value: '30', label: '30 min' },
  { value: '60', label: '1 hour', disabled: true },
];
const radio = (name: string) =>
  screen.getByRole<HTMLInputElement>('radio', { name });

describe('RadioGroup', () => {
  afterEach(cleanup);

  it('keeps only one option selected', () => {
    const onValueChange = vi.fn();
    render(
      <RadioGroup
        label="Link works for"
        options={options}
        defaultValue="5"
        onValueChange={onValueChange}
      />,
    );
    fireEvent.click(radio('30 min'));
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('30');
    expect(radio('30 min').checked).toBe(true);
    expect(radio('5 min').checked).toBe(false);
    expect(radio('1 hour').disabled).toBe(true);
    expect(radio('5 min').name).toBe(radio('30 min').name);
    expect(
      screen.getByRole('radiogroup', { name: 'Link works for' }),
    ).toBeTruthy();
  });

  it('works with children', () => {
    render(
      <RadioGroup aria-label="Mode" value="online">
        <RadioButton value="online" label="Online" />
        <RadioButton value="local" label="Nearby" />
      </RadioGroup>,
    );
    expect(radio('Online').checked).toBe(true);
  });
});
