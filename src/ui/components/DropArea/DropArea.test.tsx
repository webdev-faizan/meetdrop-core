import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DropArea } from './DropArea';

const file = (name: string, type: string, size = 10) =>
  new File(['x'.repeat(size)], name, { type });

const transfer = (files: File[], folder?: string) => ({
  types: ['Files'],
  items: [
    ...files.map(item => ({
      kind: 'file',
      getAsFile: () => item,
      webkitGetAsEntry: () => ({ isDirectory: false, name: item.name }),
    })),
    ...(folder
      ? [
          {
            kind: 'file',
            getAsFile: () => null,
            webkitGetAsEntry: () => ({ isDirectory: true, name: folder }),
          },
        ]
      : []),
  ],
});

describe('DropArea', () => {
  afterEach(cleanup);

  it('accepts good files and explains the rest', () => {
    const onFiles = vi.fn();
    const onReject = vi.fn();
    const photo = file('plan.png', 'image/png');
    render(
      <DropArea
        accept="image/*,.pdf"
        maxSize={50}
        onFiles={onFiles}
        onReject={onReject}
      />,
    );
    const area = screen.getByText('Drop files to send');
    fireEvent.dragOver(area, { dataTransfer: transfer([photo]) });
    expect(screen.queryByText('Let go to add them')).not.toBeNull();
    fireEvent.drop(screen.getByText('Let go to add them'), {
      dataTransfer: transfer(
        [
          photo,
          file('song.mp3', 'audio/mpeg'),
          file('huge.pdf', 'application/pdf', 80),
        ],
        'Drawings',
      ),
    });
    expect(onFiles).toHaveBeenCalledExactlyOnceWith([photo]);
    expect(onReject).toHaveBeenCalledExactlyOnceWith([
      { name: 'Drawings', reason: 'folder' },
      { name: 'song.mp3', reason: 'type' },
      { name: 'huge.pdf', reason: 'size' },
    ]);
  });

  it('ignores drops while disabled', () => {
    const onFiles = vi.fn();
    render(<DropArea disabled onFiles={onFiles} />);
    fireEvent.drop(screen.getByText('Drop files to send'), {
      dataTransfer: transfer([file('a.png', 'image/png')]),
    });
    expect(onFiles).not.toHaveBeenCalled();
  });
});
