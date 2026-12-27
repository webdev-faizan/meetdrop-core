import { createRef } from 'react';
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GlassIconButton } from './GlassIconButton';

const tooltip = () => screen.queryByRole('tooltip', { hidden: true });
const hover = (element: HTMLElement) => {
  fireEvent(element, new MouseEvent('pointerenter'));
  act(() => vi.advanceTimersByTime(500));
};

describe('GlassIconButton', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('uses the label as its name and calls onClick', () => {
    const onClick = vi.fn();
    render(
      <GlassIconButton label="Mute" onClick={onClick}>
        <svg />
      </GlassIconButton>,
    );
    const button = screen.getByRole('button', { name: 'Mute' });
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(button.getAttribute('type')).toBe('button');
  });

  it('swaps the icon and tells screen readers when selected', () => {
    render(
      <GlassIconButton
        label="Mute"
        selected
        selectedIcon={<svg data-testid="off" />}
      >
        <svg data-testid="on" />
      </GlassIconButton>,
    );
    expect(screen.getByRole('button').getAttribute('aria-pressed')).toBe(
      'true',
    );
    expect(screen.queryByTestId('off')).not.toBeNull();
    expect(screen.queryByTestId('on')).toBeNull();
  });

  it('blocks clicks while loading', () => {
    const onClick = vi.fn();
    render(
      <GlassIconButton label="Call" loading onClick={onClick}>
        <svg />
      </GlassIconButton>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Call' }));
    expect(onClick).not.toHaveBeenCalled();
    expect(screen.getByRole('button').getAttribute('aria-busy')).toBe('true');
  });

  it('shows the badge, limits it and hides it at zero', () => {
    const button = (badge: number) => (
      <GlassIconButton label="Chat" badge={badge}>
        <svg />
      </GlassIconButton>
    );
    const { rerender } = render(button(120));
    expect(screen.getByRole('button', { name: 'Chat, 99+' })).toBeTruthy();
    rerender(button(0));
    expect(screen.getByRole('button', { name: 'Chat' }).textContent).toBe('');
  });

  it('shows the tooltip after a short hover and hides it on Escape', () => {
    vi.useFakeTimers();
    render(
      <GlassIconButton label="Share screen">
        <svg />
      </GlassIconButton>,
    );
    hover(screen.getByRole('button'));
    expect(tooltip()?.textContent).toBe('Share screen');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(tooltip()).toBeNull();
  });

  it('can turn the tooltip off', () => {
    vi.useFakeTimers();
    render(
      <GlassIconButton label="Close" tooltip={false}>
        <svg />
      </GlassIconButton>,
    );
    hover(screen.getByRole('button'));
    expect(tooltip()).toBeNull();
  });

  it('becomes a link when it has an href', () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <GlassIconButton ref={ref} label="Home" href="/" selected>
        <svg />
      </GlassIconButton>,
    );
    const link = screen.getByRole('link', { name: 'Home' });
    expect(ref.current).toBe(link);
    expect(link.getAttribute('href')).toBe('/');
    expect(link.getAttribute('aria-current')).toBe('page');
  });
});
