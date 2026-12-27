import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GlassSwitch } from '../Form/GlassSwitch';
import { GroupedList } from './GroupedList';
import { ListRow } from './ListRow';

describe('GroupedList', () => {
  afterEach(cleanup);

  it('keeps the row action and the end button apart', () => {
    const onOpen = vi.fn();
    const onCopy = vi.fn();
    render(
      <GroupedList label="Contact">
        <ListRow
          title="Sara Khan"
          description="Online"
          onClick={onOpen}
          end={
            <button type="button" onClick={onCopy}>
              Copy
            </button>
          }
        />
        <ListRow title="Join a group" href="/groups" />
      </GroupedList>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
    expect(onCopy).toHaveBeenCalledTimes(1);
    expect(onOpen).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Sara Khan' }));
    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('list', { name: 'Contact' }).children).toHaveLength(
      2,
    );
    expect(
      screen.getByRole('link', { name: 'Join a group' }).getAttribute('href'),
    ).toBe('/groups');
  });

  it('switches a setting from its title', () => {
    const onCheckedChange = vi.fn();
    render(
      <ListRow
        title="Camera on"
        labelFor="camera"
        end={<GlassSwitch id="camera" onCheckedChange={onCheckedChange} />}
      />,
    );
    fireEvent.click(screen.getByText('Camera on'));
    expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(true);
    expect(screen.getByRole('switch', { name: 'Camera on' })).toBeTruthy();
  });
});
