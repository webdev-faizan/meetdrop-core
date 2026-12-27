import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GlassPopover } from './GlassPopover';
import type { GlassPopoverProps } from './GlassPopover.types';
import { MenuItem } from './MenuItem';

const trigger = () => screen.getByRole('button', { name: 'More' });
const menu = () => screen.queryByRole('menu', { hidden: true });
const item = (name: string) =>
  screen.getByRole('menuitem', { name, hidden: true });

const setup = (
  props: Partial<GlassPopoverProps> = {},
  onSelect: () => void = () => undefined,
) =>
  render(
    <>
      <GlassPopover
        label="Group options"
        role="menu"
        trigger={<button type="button">More</button>}
        {...props}
      >
        <MenuItem onSelect={onSelect}>Edit group</MenuItem>
        <MenuItem disabled>Add people</MenuItem>
        <MenuItem destructive>Delete group</MenuItem>
      </GlassPopover>
      <p>Outside</p>
    </>,
  );

describe('GlassPopover', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('opens on click, focuses the first item and closes after selecting', () => {
    const onSelect = vi.fn();
    setup({}, onSelect);
    trigger().focus();
    fireEvent.click(trigger());
    expect(trigger().getAttribute('aria-expanded')).toBe('true');
    expect(document.activeElement).toBe(item('Edit group'));
    fireEvent.click(item('Edit group'));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(menu()).toBeNull();
    expect(document.activeElement).toBe(trigger());
  });

  it('moves with the arrow keys and skips disabled items', () => {
    setup();
    fireEvent.click(trigger());
    fireEvent.keyDown(item('Edit group'), { key: 'ArrowDown' });
    expect(document.activeElement).toBe(item('Delete group'));
    fireEvent.keyDown(item('Delete group'), { key: 'ArrowDown' });
    expect(document.activeElement).toBe(item('Edit group'));
    fireEvent.keyDown(item('Edit group'), { key: 'd' });
    expect(document.activeElement).toBe(item('Delete group'));
  });

  it('closes on Escape and on an outside press, with the reason', () => {
    const onOpenChange = vi.fn();
    setup({ onOpenChange });
    fireEvent.click(trigger());
    fireEvent.keyDown(document.body, { key: 'Escape' });
    fireEvent.click(trigger());
    fireEvent.pointerDown(screen.getByText('Outside'));
    expect(menu()).toBeNull();
    expect(onOpenChange.mock.calls).toEqual([
      [true, 'trigger'],
      [false, 'escape'],
      [true, 'trigger'],
      [false, 'outside'],
    ]);
  });

  it('opens on hover and stays open while moving into it', () => {
    vi.useFakeTimers();
    setup({ openOn: 'hover' });
    const wait = (time: number) => act(() => vi.advanceTimersByTime(time));

    fireEvent.pointerEnter(trigger());
    wait(200);
    expect(menu()).not.toBeNull();
    expect(menu()?.contains(document.activeElement)).toBe(false);

    fireEvent.pointerLeave(trigger());
    wait(100);
    fireEvent.pointerEnter(menu() as HTMLElement);
    wait(500);
    expect(menu()).not.toBeNull();

    fireEvent.pointerLeave(menu() as HTMLElement);
    wait(500);
    expect(menu()).toBeNull();
  });

  it('keeps a hovered popover open after a click', () => {
    vi.useFakeTimers();
    setup({ openOn: 'hover' });
    fireEvent.pointerEnter(trigger());
    act(() => vi.advanceTimersByTime(200));
    fireEvent.click(trigger());
    fireEvent.pointerLeave(trigger());
    act(() => vi.advanceTimersByTime(500));
    expect(menu()).not.toBeNull();
    fireEvent.click(trigger());
    expect(menu()).toBeNull();
  });

  it('does not open when disabled', () => {
    setup({ disabled: true });
    fireEvent.click(trigger());
    expect(menu()).toBeNull();
  });
});
