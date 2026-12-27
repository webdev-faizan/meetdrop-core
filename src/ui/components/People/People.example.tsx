/**
 * People examples (ContactRow, CallRow, GroupRow, GroupAvatar, MemberRow,
 * PersonShortcut, PickRow) — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState } from 'react';
import { MicOff, Phone, Video } from 'lucide-react';
import {
  ExampleLabel as Label,
  ExampleSection as Section,
  ExampleValue,
  exampleGrid,
  exampleRow as row,
} from '../ExampleSection.example';
import { GlassIconButton } from '../GlassIconButton/GlassIconButton';
import { GroupedList } from '../GroupedList/GroupedList';
import { CallRow } from './CallRow';
import { ContactRow } from './ContactRow';
import { GroupAvatar } from './GroupAvatar';
import { GroupRow } from './GroupRow';
import { MemberRow } from './MemberRow';
import { PersonShortcut } from './PersonShortcut';
import { PickRow } from './PickRow';

const invitees = [
  { name: 'Sara Khan', presence: 'online' as const, picture: 'hijab' as const },
  { name: 'Ali Raza', presence: 'online' as const, picture: 'beard' as const },
  { name: 'Jordan Lee', presence: 'offline' as const },
  { name: 'Hamza Noor', presence: 'offline' as const, picture: 'initials-gold' as const },
  { name: 'Mia Chen', presence: 'online' as const, picture: 'glasses' as const, disabled: true },
];

/** Multi-select "invite people" list: the whole row toggles the checkbox. */
const InviteDemo = () => {
  const [picked, setPicked] = useState<string[]>(['Sara Khan']);

  const toggle = (name: string, checked: boolean) =>
    setPicked(current => (checked ? [...current, name] : current.filter(n => n !== name)));

  return (
    <div style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <GroupedList label="Invite to session" footer="Mia is already in another call.">
        {invitees.map(person => (
          <PickRow
            key={person.name}
            name={person.name}
            presence={person.presence}
            picture={person.picture}
            disabled={person.disabled}
            description={person.disabled ? 'In another call' : undefined}
            checked={picked.includes(person.name)}
            onCheckedChange={checked => toggle(person.name, checked)}
          />
        ))}
      </GroupedList>
      <ExampleValue>selected = {JSON.stringify(picked)}</ExampleValue>
    </div>
  );
};

/** Session members with a muted state shown in the end slot. */
const MembersDemo = () => {
  const [active, setActive] = useState('Faizan Ali');

  return (
    <div style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <GroupedList label="In this session · 4">
        <MemberRow
          name="Faizan Ali"
          you
          host
          presence="online"
          picture="headset"
          selected={active === 'Faizan Ali'}
          onClick={() => setActive('Faizan Ali')}
        />
        <MemberRow
          name="Sara Khan"
          presence="online"
          picture="hijab"
          selected={active === 'Sara Khan'}
          onClick={() => setActive('Sara Khan')}
        />
        <MemberRow
          name="Ali Raza"
          presence="online"
          picture="beard"
          description="Muted"
          end={<MicOff size={18} aria-label="Muted" />}
          selected={active === 'Ali Raza'}
          onClick={() => setActive('Ali Raza')}
        />
        <MemberRow name="Jordan Lee" presence="offline" description="Reconnecting…" disabled />
      </GroupedList>
      <ExampleValue>focused = "{active}"</ExampleValue>
    </div>
  );
};

export const PeopleExample = () => (
  <>
    <Section title="People — contacts (ContactRow)">
      <div style={exampleGrid}>
        <GroupedList label="Contacts">
          <ContactRow name="Sara Khan" presence="online" picture="hijab" />
          <ContactRow name="Ali Raza" presence="online" picture="beard" />
          <ContactRow name="Jordan Lee" presence="offline" />
          <ContactRow name="Hamza Noor" picture="initials-gold" description="Last seen yesterday" />
          <ContactRow name="Mia Chen" presence="online" picture="glasses" href="#contact-mia" />
        </GroupedList>
        <GroupedList label="Nearby devices" footer="Rows can also act as buttons.">
          <ContactRow
            name="Sara's iPhone"
            presence="online"
            picture="soft"
            end={
              <GlassIconButton label="Call Sara" variant="text" size="small">
                <Phone />
              </GlassIconButton>
            }
          />
          <ContactRow name="Office laptop" presence="offline" picture="robot" disabled />
        </GroupedList>
      </div>
    </Section>

    <Section title="People — recent calls (CallRow)">
      <GroupedList label="Recent calls">
        <CallRow name="Ali Raza" type="video" duration={3725} time="6:12 PM" picture="beard" />
        <CallRow name="Sara Khan" type="audio" duration={142} time="5:03 PM" picture="hijab" />
        <CallRow name="Ali Raza" type="audio" missed time="4:40 PM" picture="beard" />
        <CallRow name="Jordan Lee" type="video" missed time="Yesterday" />
        <CallRow name="Design review" type="video" time="Mon" onClick={() => undefined} />
      </GroupedList>
    </Section>

    <Section title="People — groups (GroupRow & GroupAvatar)">
      <div style={exampleGrid}>
        <GroupedList label="Groups">
          <GroupRow name="Family" count={1} />
          <GroupRow name="Design team" count={6} />
          <GroupRow name="Weekend trip" count={12} description="Ali shared 3 photos" />
        </GroupedList>
        <div style={{ display: 'grid', gap: 'var(--space-16)' }}>
          <div style={row}>
            <Label>initials</Label>
            <GroupAvatar name="Family" />
            <GroupAvatar name="Design team" size={64} />
          </div>
          <div style={row}>
            <Label>members</Label>
            <GroupAvatar name="Pair" members={['Sara Khan', 'Ali Raza']} size={72} />
            <GroupAvatar name="Trio" members={['Sara Khan', 'Ali Raza', 'Jordan Lee']} size={72} />
            <GroupAvatar
              name="Site team"
              members={['Jordan Lee', 'Sara Khan', 'Ali Raza', 'Hamza Noor', 'Mia Chen']}
              size={72}
            />
          </div>
          <div style={row}>
            <Label>large</Label>
            <GroupAvatar name="Weekend trip" members={['Ali Raza', 'Sara Khan', 'Mia Chen', 'Hamza Noor']} />
          </div>
        </div>
      </div>
    </Section>

    <Section title="People — session members (MemberRow)">
      <MembersDemo />
    </Section>

    <Section title="People — shortcuts (PersonShortcut)">
      <div style={row}>
        <PersonShortcut name="Sara" presence="online" picture="hijab" onClick={() => undefined} />
        <PersonShortcut name="Ali" presence="online" picture="beard" onClick={() => undefined} />
        <PersonShortcut name="Jordan" presence="offline" href="#call-jordan" />
        <PersonShortcut name="Hamza" picture="initials-gold" label="Call Hamza" />
        <PersonShortcut name="Mia" picture="glasses" />
        <PersonShortcut name="New call" picture="soft" label="Start a new video call" />
      </div>
      <div style={row}>
        <Video size={16} aria-hidden />
        <span style={{ font: 'var(--type-small)', color: 'var(--text-secondary)' }}>
          Shortcuts are buttons, or links when given <code>href</code>.
        </span>
      </div>
    </Section>

    <Section title="People — invite (PickRow)">
      <InviteDemo />
    </Section>
  </>
);
