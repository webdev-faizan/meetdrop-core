import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MessageBox } from './MessageBox';

const box = () => screen.getByLabelText<HTMLTextAreaElement>('Message');
const write = (value: string) => fireEvent.change(box(), { target: { value } });

describe('MessageBox', () => {
  afterEach(cleanup);

  it('sends with Enter, then clears', () => {
    const onSend = vi.fn();
    render(<MessageBox onSend={onSend} />);
    write('  Hi Jordan  ');
    fireEvent.keyDown(box(), { key: 'Enter', shiftKey: true });
    expect(onSend).not.toHaveBeenCalled();
    fireEvent.keyDown(box(), { key: 'Enter' });
    expect(onSend).toHaveBeenCalledExactlyOnceWith('Hi Jordan');
    expect(box().value).toBe('');
  });

  it('does not send empty messages', () => {
    const onSend = vi.fn();
    render(<MessageBox onSend={onSend} />);
    write('   ');
    fireEvent.keyDown(box(), { key: 'Enter' });
    expect(onSend).not.toHaveBeenCalled();
    expect(screen.getByRole<HTMLButtonElement>('button').disabled).toBe(true);
  });
});
