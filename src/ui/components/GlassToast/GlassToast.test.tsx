import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Toaster } from './Toaster';
import { toast } from './toastStore';

const wait = (time: number) => act(() => vi.advanceTimersByTimeAsync(time));
const show = (run: () => void) => act(() => run());
const button = (name: string) =>
  screen.getByRole('button', { name, hidden: true });

describe('toast', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    render(<Toaster limit={2} />);
  });

  afterEach(async () => {
    show(() => toast.dismiss());
    await wait(300);
    cleanup();
    vi.useRealTimers();
  });

  it('shows a message and leaves by itself', async () => {
    show(() => toast.success('File sent', { message: 'Jordan has it.' }));
    expect(screen.getByRole('status', { hidden: true }).textContent).toContain(
      'File sentJordan has it.',
    );
    await wait(4900);
    expect(screen.queryByText('File sent')).not.toBeNull();
    await wait(400);
    expect(screen.queryByText('File sent')).toBeNull();
  });

  it('waits while the pointer is on it', async () => {
    show(() => toast.info('Link copied'));
    await wait(4000);
    const row = screen.getByRole('status', { hidden: true });
    fireEvent.pointerEnter(row);
    await wait(10_000);
    expect(screen.queryByText('Link copied')).not.toBeNull();
    fireEvent.pointerLeave(row);
    await wait(1300);
    expect(screen.queryByText('Link copied')).toBeNull();
  });

  it('runs the action and stays open when it fails', async () => {
    const onAction = vi.fn().mockRejectedValueOnce(new Error('offline'));
    show(() =>
      toast.error('File not sent', { action: { label: 'Retry', onAction } }),
    );
    fireEvent.click(button('Retry'));
    await wait(10);
    expect(screen.queryByText('That didn’t work. Try again.')).not.toBeNull();
    fireEvent.click(button('Retry'));
    await wait(300);
    expect(onAction).toHaveBeenCalledTimes(2);
    expect(screen.queryByText('File not sent')).toBeNull();
  });

  it('follows a promise from loading to success', async () => {
    let finish: (name: string) => void = () => undefined;
    const work = new Promise<string>(resolve => {
      finish = resolve;
    });
    show(() => {
      void toast.promise(work, {
        loading: 'Sending',
        success: name => ({ title: 'Sent', message: name }),
        error: 'Not sent',
      });
    });
    await wait(20_000);
    expect(screen.queryByText('Sending')).not.toBeNull();
    finish('Notes.pdf');
    await wait(10);
    expect(screen.queryByText('Sending')).toBeNull();
    expect(screen.queryByText('Notes.pdf')).not.toBeNull();
  });

  it('keeps only the newest toasts and updates one by id', async () => {
    show(() => toast.info('One'));
    show(() => toast.info('Two'));
    show(() => toast.info('Three', { id: 'upload' }));
    await wait(300);
    expect(screen.queryByText('One')).toBeNull();
    show(() => toast.success('Three is done', { id: 'upload' }));
    expect(screen.getAllByRole('status', { hidden: true })).toHaveLength(2);
    expect(screen.queryByText('Three')).toBeNull();
  });
});
