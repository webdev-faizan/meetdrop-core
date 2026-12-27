import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Avatar } from './Avatar';
import { PicturePicker } from './PicturePicker';
import { getInitials } from './pictures';

describe('PicturePicker', () => {
  afterEach(cleanup);

  it('offers every picture and reports the choice', () => {
    const onValueChange = vi.fn();
    render(<PicturePicker name="Faizan Ali" onValueChange={onValueChange} />);
    expect(screen.getAllByRole('radio')).toHaveLength(18);
    fireEvent.click(screen.getByRole('radio', { name: 'Cat' }));
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('cat');
  });

  it('makes initials from any name', () => {
    expect(getInitials('Faizan Ali')).toBe('FA');
    expect(getInitials('  sara  ')).toBe('S');
    expect(getInitials('')).toBe('?');
    render(<Avatar name="Sara Khan" picture="initials-mint" />);
    expect(screen.getByRole('img', { name: 'Sara Khan' }).textContent).toBe(
      'SK',
    );
  });
});
