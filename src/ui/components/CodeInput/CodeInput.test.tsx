import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CodeInput } from './CodeInput';

const type = (value: string) =>
  fireEvent.change(screen.getByLabelText('Join code'), { target: { value } });

describe('CodeInput', () => {
  afterEach(cleanup);

  it('cleans a pasted code and reports when it is complete', () => {
    const onComplete = vi.fn();
    render(<CodeInput label="Join code" onComplete={onComplete} />);
    type('k7q');
    expect(onComplete).not.toHaveBeenCalled();
    type('k7q-2xm extra');
    expect(onComplete).toHaveBeenCalledExactlyOnceWith('K7Q2XM');
  });

  it('accepts only numbers when asked', () => {
    render(<CodeInput label="Join code" type="numbers" length={4} />);
    type('1a2b3c4d5');
    expect(screen.getByLabelText<HTMLInputElement>('Join code').value).toBe(
      '1234',
    );
  });

  it('connects the error message', () => {
    render(<CodeInput label="Join code" error="Wrong code" />);
    const id = screen
      .getByLabelText('Join code')
      .getAttribute('aria-describedby');
    expect(document.getElementById(id ?? '')?.textContent).toBe('Wrong code');
  });
});
