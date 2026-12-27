import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CallRow } from './CallRow';
import { ContactRow } from './ContactRow';
import { GroupAvatar } from './GroupAvatar';
import { GroupRow } from './GroupRow';
import { MemberRow } from './MemberRow';
import { PersonShortcut } from './PersonShortcut';
import { PickRow } from './PickRow';

describe('people', () => {
  afterEach(cleanup);

  it('writes the second line of each row', () => {
    render(
      <>
        <ContactRow name="Sara Khan" presence="online" />
        <GroupRow name="Family" count={1} />
        <CallRow name="Ali Raza" type="video" duration={3725} time="6:12 PM" />
        <CallRow name="Ali Raza" type="audio" missed time="4:40 PM" />
        <MemberRow name="Faizan Ali" you host />
      </>,
    );
    [
      'Online',
      '1 person',
      'Video call, 1:02:05',
      'Missed audio call',
      'You',
      'Host',
    ].forEach(text => expect(screen.getByText(text)).toBeTruthy());
    expect(screen.getAllByText('FA')).toHaveLength(2);
  });

  it('picks a person from the whole row', () => {
    const onCheckedChange = vi.fn();
    render(
      <PickRow
        name="Jordan Lee"
        checked={false}
        onCheckedChange={onCheckedChange}
      />,
    );
    fireEvent.click(screen.getByText('Jordan Lee'));
    expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(true);
    expect(screen.getByRole('checkbox', { name: 'Jordan Lee' })).toBeTruthy();
  });

  it('counts people that do not fit in the group picture', () => {
    render(
      <>
        <GroupAvatar
          name="Site team"
          members={['Jordan Lee', 'Sara Khan', 'Ali Raza', 'Hamza Noor']}
        />
        <PersonShortcut name="Jordan" presence="online" href="/calls/jordan" />
      </>,
    );
    expect(screen.getByText('+2')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Jordan, online' })).toBeTruthy();
  });
});
