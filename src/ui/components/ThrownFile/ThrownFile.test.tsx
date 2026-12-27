import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { formatFileSize } from './fileDetails';
import { ThrowableFile } from './ThrowableFile';
import { ThrowFileArea } from './ThrowFileArea';
import { ThrowTarget } from './ThrowTarget';

const file = new File(['hello'], 'plan.pdf', { type: 'application/pdf' });

const transfer = {
  types: ['Files'],
  items: [{ kind: 'file', getAsFile: () => file }],
};

const setup = () => {
  const onThrow = vi.fn();
  const onThrowToAll = vi.fn();
  render(
    <ThrowFileArea onThrow={onThrow} onThrowToAll={onThrowToAll}>
      <ThrowTarget id="jordan" name="Jordan">
        <p>Jordan video</p>
      </ThrowTarget>
      <ThrowTarget id="me" name="You" disabled>
        <p>My video</p>
      </ThrowTarget>
      <ThrowTarget id="sara" name="Sara">
        <p>Sara video</p>
      </ThrowTarget>
      <ThrowableFile file={file} />
    </ThrowFileArea>,
  );
  return { onThrow, onThrowToAll };
};

describe('ThrownFile', () => {
  afterEach(cleanup);

  it('formats sizes', () => {
    expect(formatFileSize(75_950_000)).toBe('75.95 MB');
    expect(formatFileSize(0)).toBe('0 B');
  });

  it('sends a dropped file to the person under it', () => {
    const { onThrow, onThrowToAll } = setup();
    const video = screen.getByText('Jordan video');
    fireEvent.dragOver(video, { dataTransfer: transfer });
    expect(screen.getByText('Let go to send to Jordan')).toBeTruthy();
    fireEvent.drop(video, { dataTransfer: transfer });
    expect(onThrow).toHaveBeenCalledExactlyOnceWith([file], 'jordan');

    fireEvent.dragOver(video, { dataTransfer: transfer });
    fireEvent.dragOver(screen.getByText('My video'), {
      dataTransfer: transfer,
    });
    const everyone = screen.getByText(/here to send to everyone/);
    fireEvent.drop(everyone, { dataTransfer: transfer });
    expect(onThrowToAll).toHaveBeenCalledExactlyOnceWith([file]);

    fireEvent.drop(screen.getByText('My video'), { dataTransfer: transfer });
    expect(onThrow).toHaveBeenCalledTimes(1);
  });

  it('works with the keyboard and skips your own video', () => {
    const { onThrow } = setup();
    const source = screen.getByRole('button', { name: /plan.pdf/ });
    fireEvent.click(source, { detail: 0 });
    fireEvent.keyDown(source, { key: 'Escape' });
    fireEvent.keyDown(source, { key: 'Enter' });
    expect(onThrow).not.toHaveBeenCalled();

    fireEvent.click(source, { detail: 0 });
    fireEvent.keyDown(source, { key: 'ArrowRight' });
    fireEvent.keyDown(source, { key: 'ArrowRight' });
    fireEvent.keyDown(source, { key: 'Enter' });
    expect(onThrow).toHaveBeenCalledExactlyOnceWith([file], 'sara');
  });
});
