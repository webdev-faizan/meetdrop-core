import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GlassSwitch } from './GlassSwitch';

const getSwitch = () => screen.getByRole<HTMLInputElement>('switch');

describe('GlassSwitch', () => {
  afterEach(cleanup);

  it('turns on and off', () => {
    const onCheckedChange = vi.fn();
    render(<GlassSwitch label="Camera" onCheckedChange={onCheckedChange} />);
    fireEvent.click(getSwitch());
    fireEvent.click(getSwitch());
    expect(onCheckedChange.mock.calls).toEqual([[true], [false]]);
  });

  it('is busy and turned off while loading', () => {
    render(<GlassSwitch label="Camera" checked readOnly loading />);
    expect(getSwitch().disabled).toBe(true);
    expect(getSwitch().getAttribute('aria-busy')).toBe('true');
  });
});
