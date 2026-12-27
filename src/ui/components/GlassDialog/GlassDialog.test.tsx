import { useState } from 'react';
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ConfirmProvider, useConfirm } from './ConfirmProvider';
import { GlassDialog } from './GlassDialog';
import type { ConfirmOptions, GlassDialogProps } from './GlassDialog.types';

const button = (name: string) =>
  screen.getByRole('button', { name, hidden: true });
const flush = () => act(() => vi.advanceTimersByTimeAsync(300));

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('GlassDialog', () => {
  const Example = (props: Partial<GlassDialogProps>) => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <button type="button" onClick={() => setOpen(true)}>
          Open
        </button>
        <GlassDialog
          title="Your link"
          open={open}
          onOpenChange={setOpen}
          {...props}
        >
          <p>Link ready</p>
        </GlassDialog>
      </>
    );
  };

  it('opens, takes the focus, closes and gives the focus back', async () => {
    render(<Example />);
    button('Open').focus();
    fireEvent.click(button('Open'));
    const dialog = screen.getByRole('dialog', { hidden: true });
    expect(dialog.contains(document.activeElement)).toBe(true);
    expect(document.documentElement.style.overflow).toBe('hidden');
    fireEvent.click(button('Close'));
    await flush();
    expect(screen.queryByText('Link ready')).toBeNull();
    expect(document.activeElement).toBe(button('Open'));
    expect(document.documentElement.style.overflow).toBe('');
  });

  it('closes on Escape and outside, but not while it is busy', () => {
    const onOpenChange = vi.fn();
    const dialog = () => screen.getByRole('dialog', { hidden: true });
    const { rerender } = render(<Example open onOpenChange={onOpenChange} />);
    fireEvent.keyDown(dialog(), { key: 'Escape' });
    fireEvent.pointerDown(dialog());
    fireEvent.click(dialog());
    fireEvent.pointerDown(screen.getByText('Link ready'));
    fireEvent.click(dialog());
    expect(onOpenChange.mock.calls).toEqual([
      [false, 'escape'],
      [false, 'outside'],
    ]);
    rerender(<Example open busy onOpenChange={onOpenChange} />);
    fireEvent.keyDown(dialog(), { key: 'Escape' });
    expect(onOpenChange).toHaveBeenCalledTimes(2);
  });
});

describe('useConfirm', () => {
  const results: boolean[] = [];

  const Example = (options: Partial<ConfirmOptions>) => {
    const confirm = useConfirm();
    return (
      <button
        type="button"
        onClick={async () => {
          results.push(
            await confirm({ title: 'Delete Site team?', ...options }),
          );
        }}
      >
        Ask
      </button>
    );
  };

  const setup = (options: Partial<ConfirmOptions> = {}) => {
    results.length = 0;
    render(
      <ConfirmProvider defaultOptions={{ confirmText: 'Yes' }}>
        <Example {...options} />
      </ConfirmProvider>,
    );
    fireEvent.click(button('Ask'));
  };

  it('answers true or false and closes by itself', async () => {
    setup();
    fireEvent.click(button('Yes'));
    await flush();
    expect(screen.queryByRole('alertdialog', { hidden: true })).toBeNull();
    fireEvent.click(button('Ask'));
    fireEvent.click(button('Cancel'));
    await flush();
    expect(results).toEqual([true, false]);
  });

  it('starts on Cancel when the action is destructive', () => {
    setup({ destructive: true });
    expect(document.activeElement).toBe(button('Cancel'));
  });

  it('waits for the work before it closes', async () => {
    let finish = () => undefined as void;
    const work = new Promise<void>(resolve => {
      finish = resolve;
    });
    setup({ onConfirm: () => work });
    fireEvent.click(button('Yes'));
    await flush();
    expect(button('Yes').getAttribute('aria-busy')).toBe('true');
    expect(results).toEqual([]);
    finish();
    await flush();
    expect(results).toEqual([true]);
  });
});
