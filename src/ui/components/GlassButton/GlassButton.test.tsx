import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { GlassButton } from './GlassButton';

afterEach(cleanup);

describe('GlassButton', () => {
  it('renders its label and handles clicks', () => {
    const onClick = vi.fn();
    render(<GlassButton onClick={onClick}>Send</GlassButton>);

    fireEvent.click(screen.getByRole('button', { name: 'Send' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('defaults to type="button" so it never submits forms by accident', () => {
    render(<GlassButton>Send</GlassButton>);
    expect(screen.getByRole('button').getAttribute('type')).toBe('button');
  });

  it('is disabled and busy while loading', () => {
    const onClick = vi.fn();
    render(
      <GlassButton loading onClick={onClick}>
        Send
      </GlassButton>
    );
    const button = screen.getByRole('button') as HTMLButtonElement;

    fireEvent.click(button);

    expect(button.disabled).toBe(true);
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(onClick).not.toHaveBeenCalled();
  });
});
