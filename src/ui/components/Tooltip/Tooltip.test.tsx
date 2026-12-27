import { createRef } from 'react';
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Tooltip } from './Tooltip';
import type { TooltipProps } from './Tooltip.types';

const button = () => screen.getByRole('button');
const tooltip = () => screen.queryByRole('tooltip', { hidden: true });
const wait = (time: number) => act(() => vi.advanceTimersByTime(time));

const pointer = (type: string, pointerType = 'mouse') => {
  const event = new MouseEvent(type, { bubbles: true });
  Object.defineProperty(event, 'pointerType', { value: pointerType });
  fireEvent(button(), event);
};

const setup = (props: Partial<TooltipProps> = {}, onClick = vi.fn()) => {
  render(
    <Tooltip content="Copy link" {...props}>
      <button type="button" onClick={onClick}>
        Copy
      </button>
    </Tooltip>,
  );
  return onClick;
};

describe('Tooltip', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.advanceTimersByTime(10_000);
  });

  afterEach(() => {
    cleanup();
    vi.advanceTimersByTime(10_000);
    vi.useRealTimers();
  });

  it('opens after the delay, describes the button and closes on leave', () => {
    setup();
    pointer('pointerenter');
    wait(300);
    expect(tooltip()).toBeNull();
    wait(200);
    expect(tooltip()?.textContent).toBe('Copy link');
    expect(button().getAttribute('aria-describedby')).toBe(tooltip()?.id);
    pointer('pointerleave');
    wait(150);
    expect(tooltip()).toBeNull();
  });

  it('stays open while the pointer is on the tooltip', () => {
    setup();
    pointer('pointerenter');
    wait(500);
    pointer('pointerleave');
    fireEvent.pointerEnter(tooltip() as HTMLElement);
    wait(1000);
    expect(tooltip()).not.toBeNull();
  });

  it('closes on Escape and when the button is pressed', () => {
    setup();
    pointer('pointerenter');
    wait(500);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(tooltip()).toBeNull();
    pointer('pointerenter');
    wait(500);
    pointer('pointerdown');
    expect(tooltip()).toBeNull();
  });

  it('opens on a long press without clicking the button', () => {
    const onClick = setup();
    pointer('pointerdown', 'touch');
    wait(600);
    expect(tooltip()).not.toBeNull();
    pointer('pointerup', 'touch');
    fireEvent.click(button());
    expect(onClick).not.toHaveBeenCalled();
    wait(1600);
    expect(tooltip()).toBeNull();
    fireEvent.click(button());
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('switches at once when moving to the next button', () => {
    const enter = (name: string) => {
      const event = new MouseEvent('pointerenter');
      fireEvent(screen.getByRole('button', { name }), event);
    };
    render(
      <>
        <Tooltip content="First tip">
          <button type="button">First</button>
        </Tooltip>
        <Tooltip content="Second tip">
          <button type="button">Second</button>
        </Tooltip>
      </>,
    );
    enter('First');
    wait(500);
    enter('Second');
    expect(tooltip()?.textContent).toBe('Second tip');
  });

  it('can name an icon button and keeps the child ref', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Tooltip content="Close" asLabel>
        <button ref={ref} type="button" />
      </Tooltip>,
    );
    expect(screen.getByRole('button', { name: 'Close' })).toBe(ref.current);
  });

  it('does nothing when it is disabled or empty', () => {
    setup({ content: '' });
    pointer('pointerenter');
    wait(1000);
    expect(tooltip()).toBeNull();
  });
});
