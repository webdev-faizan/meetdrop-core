import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GlassSlider } from './GlassSlider';

const slider = () => screen.getByRole<HTMLInputElement>('slider');

describe('GlassSlider', () => {
  afterEach(cleanup);

  it('shows the formatted value and sends a number', () => {
    const onValueChange = vi.fn();
    render(
      <GlassSlider
        label="Volume"
        defaultValue={40}
        formatValue={value => `${value}%`}
        onValueChange={onValueChange}
      />,
    );
    fireEvent.input(slider(), { target: { value: '70' } });
    expect(onValueChange).toHaveBeenCalledWith(70);
    expect(screen.getByText('70%')).toBeTruthy();
    expect(slider().getAttribute('aria-valuetext')).toBe('70%');
  });

  it('commits only when the change is finished', () => {
    const onValueCommit = vi.fn();
    render(<GlassSlider aria-label="Volume" onValueCommit={onValueCommit} />);
    fireEvent.input(slider(), { target: { value: '20' } });
    expect(onValueCommit).not.toHaveBeenCalled();
    fireEvent(slider(), new Event('change', { bubbles: true }));
    expect(onValueCommit).toHaveBeenCalledExactlyOnceWith(20);
  });
});
