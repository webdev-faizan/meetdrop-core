/**
 * PicturePicker / Avatar examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState } from 'react';
import {
  ExampleLabel as Label,
  ExampleSection as Section,
  ExampleValue,
  exampleRow as row,
} from '../ExampleSection.example';
import { GlassInput } from '../GlassInput/GlassInput';
import { Avatar } from './Avatar';
import { PicturePicker } from './PicturePicker';
import type { AvatarPicture } from './pictures';

const drawn: AvatarPicture[] = [
  'beard',
  'hijab',
  'glasses',
  'long-hair',
  'wool-cap',
  'curly',
  'headset',
  'bun',
  'silver',
  'hoodie',
  'cat',
  'robot',
];
const initials: AvatarPicture[] = [
  'initials-green',
  'initials-forest',
  'initials-ink',
  'initials-mint',
  'initials-gold',
  'initials-grey',
];
const sizes = [24, 32, 40, 58, 80];

const participants: { name: string; picture: AvatarPicture }[] = [
  { name: 'Faizan Ali', picture: 'headset' },
  { name: 'Sara Khan', picture: 'hijab' },
  { name: 'Leo Martin', picture: 'initials-gold' },
  { name: 'Mia Chen', picture: 'bun' },
];

/** Profile setup: name + picture, previewed live. */
const ProfileDemo = () => {
  const [name, setName] = useState('Faizan Ali');
  const [picture, setPicture] = useState<AvatarPicture>('initials-green');

  return (
    <div style={{ display: 'grid', gap: 'var(--space-16)' }}>
      <div style={row}>
        <Avatar name={name || 'Guest'} picture={picture} size={80} />
        <GlassInput label="Display name" value={name} onValueChange={setName} />
      </div>
      <PicturePicker name={name || 'Guest'} label="Profile picture" value={picture} onValueChange={setPicture} />
      <ExampleValue>value = "{picture}"</ExampleValue>
    </div>
  );
};

export const PicturePickerExample = () => (
  <>
    <Section title="PicturePicker — controlled (profile setup)">
      <ProfileDemo />
    </Section>

    <Section title="PicturePicker — options">
      <PicturePicker name="Sara Khan" label="Initials only" pictures={initials} defaultValue="initials-ink" />
      <PicturePicker name="Leo Martin" label="Drawn only, small" pictures={drawn} defaultValue="robot" size={40} />
      <PicturePicker name="Guest" aria-label="Disabled picker" pictures={initials.slice(0, 4)} disabled />
    </Section>

    <Section title="Avatar — pictures">
      <div style={row}>
        {drawn.map(picture => (
          <Avatar key={picture} name={picture} picture={picture} size={48} />
        ))}
      </div>
      <div style={row}>
        {initials.map(picture => (
          <Avatar key={picture} name="Mia Chen" picture={picture} size={48} />
        ))}
      </div>
    </Section>

    <Section title="Avatar — sizes, image & decorative">
      <div style={row}>
        <Label>sizes</Label>
        {sizes.map(size => (
          <Avatar key={size} name="Faizan Ali" size={size} />
        ))}
      </div>
      <div style={row}>
        <Label>src image</Label>
        <Avatar
          name="Custom upload"
          size={58}
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3Crect width='1' height='1' fill='%236ec531'/%3E%3C/svg%3E"
        />
        <Label>decorative</Label>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-8)' }}>
          <Avatar name="Sara Khan" picture="hijab" size={32} decorative />
          <span style={{ font: 'var(--type-body-medium)' }}>Sara Khan</span>
        </span>
      </div>
    </Section>

    <Section title="Avatar — presence & soft">
      <div style={row}>
        <Label>online</Label>
        <Avatar name="Ali Raza" picture="headset" size={48} presence="online" />
        <Avatar name="Mia Chen" size={48} presence="online" />
        <Label>offline</Label>
        <Avatar name="Sara Khan" picture="hijab" size={48} presence="offline" />
        <Avatar name="Tom Reed" size={48} presence="offline" />
      </div>
      <div style={row}>
        <Label>soft</Label>
        {sizes.map(size => (
          <Avatar key={size} name="Faizan Ali" picture="soft" size={size} />
        ))}
        <Avatar name="Guest" picture="soft" size={48} presence="online" />
      </div>
    </Section>

    <Section title="Avatar — participants list">
      <div style={row}>
        {participants.map(person => (
          <span key={person.name} style={{ display: 'grid', justifyItems: 'center', gap: 'var(--space-4)' }}>
            <Avatar name={person.name} picture={person.picture} size={48} decorative />
            <span style={{ font: 'var(--type-small)', color: 'var(--text-secondary)' }}>{person.name}</span>
          </span>
        ))}
      </div>
    </Section>
  </>
);
