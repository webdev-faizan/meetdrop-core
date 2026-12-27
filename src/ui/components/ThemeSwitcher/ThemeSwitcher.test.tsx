import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ThemeSwitcher } from './ThemeSwitcher';

afterEach(() => {
  cleanup();
  localStorage.clear();
  delete document.documentElement.dataset.theme;
});

describe('ThemeSwitcher', () => {
  it('applies and remembers the chosen theme', () => {
    render(<ThemeSwitcher />);

    fireEvent.click(screen.getByRole('radio', { name: 'Dark theme' }));

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('meetdrop-theme')).toBe('dark');
    expect(screen.getByRole('radio', { name: 'Dark theme' }).getAttribute('aria-checked')).toBe('true');
    expect(screen.getByRole('radio', { name: 'Light theme' }).getAttribute('aria-checked')).toBe('false');
  });

  it('can hide the system option', () => {
    render(<ThemeSwitcher showSystem={false} />);
    expect(screen.getAllByRole('radio')).toHaveLength(2);
  });
});
