import { createRef } from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GlassButton } from './GlassButton';

const getButton = () => screen.getByRole<HTMLButtonElement>('button');

describe('GlassButton', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('does not submit forms by default', () => {
    render(<GlassButton>Save</GlassButton>);
    expect(getButton().type).toBe('button');
  });

  it('calls onClick', () => {
    const onClick = vi.fn();
    render(<GlassButton onClick={onClick}>Save</GlassButton>);
    fireEvent.click(getButton());
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('blocks clicks and shows it is busy while loading', () => {
    const onClick = vi.fn();
    render(
      <GlassButton loading onClick={onClick}>
        Save
      </GlassButton>
    );
    fireEvent.click(getButton());
    expect(onClick).not.toHaveBeenCalled();
    expect(getButton().getAttribute('aria-busy')).toBe('true');
  });

  it('replaces the start icon with the spinner while loading', () => {
    render(
      <GlassButton loading startIcon={<span data-testid="icon" />}>
        Save
      </GlassButton>
    );
    expect(screen.queryByTestId('icon')).toBeNull();
    expect(getButton().querySelectorAll('svg')).toHaveLength(1);
  });

  it('tells screen readers when it is selected', () => {
    render(<GlassButton selected>Grid</GlassButton>);
    expect(getButton().getAttribute('aria-pressed')).toBe('true');
  });

  it('shows the success label, then goes back to normal', () => {
    vi.useFakeTimers();
    const button = (severity: 'default' | 'success') => (
      <GlassButton severity={severity} successLabel="Copied" successDuration={2000}>
        Copy link
      </GlassButton>
    );
    const { rerender } = render(button('success'));
    expect(getButton().textContent).toBe('Copied');

    act(() => vi.advanceTimersByTime(2000));
    expect(getButton().textContent).toBe('Copy link');

    rerender(button('default'));
    rerender(button('success'));
    expect(getButton().textContent).toBe('Copied');
  });

  it('keeps the success label when there is no duration', () => {
    render(
      <GlassButton severity="success" successLabel="Copied">
        Copy link
      </GlassButton>
    );
    expect(getButton().textContent).toBe('Copied');
  });

  it('passes the ref and className through', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <GlassButton ref={ref} className="extra">
        Save
      </GlassButton>
    );
    expect(ref.current).toBe(getButton());
    expect(getButton().classList.contains('extra')).toBe(true);
  });

  it('becomes a real link when it has an href', () => {
    render(<GlassButton href="/privacy">Privacy</GlassButton>);
    const link = screen.getByRole('link', { name: 'Privacy' });
    expect(link.tagName).toBe('A');
    expect(link.getAttribute('href')).toBe('/privacy');
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('protects links that open in a new tab', () => {
    render(
      <GlassButton href="https://example.com" target="_blank">
        Help
      </GlassButton>
    );
    expect(screen.getByRole('link').getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('turns a disabled link off', () => {
    const onClick = vi.fn();
    render(
      <GlassButton href="/privacy" disabled onClick={onClick}>
        Privacy
      </GlassButton>
    );
    const link = screen.getByRole('link');
    fireEvent.click(link);
    expect(onClick).not.toHaveBeenCalled();
    expect(link.hasAttribute('href')).toBe(false);
    expect(link.getAttribute('aria-disabled')).toBe('true');
  });

  it('marks a selected link as the current page', () => {
    render(
      <GlassButton href="/" selected>
        Home
      </GlassButton>
    );
    expect(screen.getByRole('link').getAttribute('aria-current')).toBe('page');
  });
});
