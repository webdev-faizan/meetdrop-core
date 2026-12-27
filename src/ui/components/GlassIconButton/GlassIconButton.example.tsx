/**
 * GlassIconButton examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState } from 'react';
import {
  Bell,
  ExternalLink,
  Github,
  MessageSquare,
  Mic,
  MicOff,
  MonitorUp,
  Paperclip,
  PhoneOff,
  Pin,
  PinOff,
  Settings,
  Share2,
  Trash2,
  Users,
  Video,
  VideoOff,
} from 'lucide-react';
import {
  ExampleLabel as Label,
  ExampleSection as Section,
  exampleRow as row,
} from '../ExampleSection.example';
import { GlassIconButton } from './GlassIconButton';
import type {
  GlassIconButtonSize,
  GlassIconButtonTooltipSide,
  GlassIconButtonVariant,
} from './GlassIconButton.types';

const variants: GlassIconButtonVariant[] = [
  'glass',
  'contained',
  'outline',
  'text',
  'warning',
  'destructive',
];
const sizes: GlassIconButtonSize[] = ['large', 'medium', 'small', 'extrasmall'];
const sides: GlassIconButtonTooltipSide[] = ['top', 'right', 'bottom', 'left'];

/** Toggle buttons: `selected` + `selectedIcon` swap the icon when active. */
const ToggleDemo = () => {
  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [pinned, setPinned] = useState(true);

  return (
    <div style={row}>
      <GlassIconButton
        label={muted ? 'Unmute' : 'Mute'}
        selected={muted}
        selectedIcon={<MicOff />}
        onClick={() => setMuted(value => !value)}
      >
        <Mic />
      </GlassIconButton>
      <GlassIconButton
        label={cameraOff ? 'Turn camera on' : 'Turn camera off'}
        selected={cameraOff}
        selectedIcon={<VideoOff />}
        onClick={() => setCameraOff(value => !value)}
      >
        <Video />
      </GlassIconButton>
      <GlassIconButton
        label={pinned ? 'Unpin' : 'Pin'}
        variant="outline"
        selected={pinned}
        selectedIcon={<PinOff />}
        onClick={() => setPinned(value => !value)}
      >
        <Pin />
      </GlassIconButton>
    </div>
  );
};

/** Badge counter: click to add unread messages, past the max it shows "9+". */
const BadgeCounterDemo = () => {
  const [unread, setUnread] = useState(3);

  return (
    <div style={row}>
      <GlassIconButton
        label="Messages"
        badge={unread}
        badgeMax={9}
        badgeLabel={`${unread} unread`}
        onClick={() => setUnread(count => count + 1)}
        tooltip="Click to add a message"
      >
        <MessageSquare />
      </GlassIconButton>
      <GlassIconButton label="Clear messages" variant="text" size="small" onClick={() => setUnread(0)}>
        <Trash2 />
      </GlassIconButton>
    </div>
  );
};

/** A realistic call control bar. */
const CallControlsDemo = () => {
  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [sharing, setSharing] = useState(false);

  return (
    <div
      role="toolbar"
      aria-label="Call controls"
      style={{
        ...row,
        width: 'fit-content',
        padding: 'var(--space-8)',
        borderRadius: 'var(--radius-full)',
        background: 'var(--glass-strong)',
        border: '1px solid var(--glass-edge)',
        boxShadow: 'var(--glass-shadow-strong)',
        backdropFilter: 'var(--glass-blur-strong)',
        WebkitBackdropFilter: 'var(--glass-blur-strong)',
      }}
    >
      <GlassIconButton
        label={muted ? 'Unmute' : 'Mute'}
        size="large"
        selected={muted}
        selectedIcon={<MicOff />}
        onClick={() => setMuted(value => !value)}
      >
        <Mic />
      </GlassIconButton>
      <GlassIconButton
        label={cameraOff ? 'Turn camera on' : 'Turn camera off'}
        size="large"
        selected={cameraOff}
        selectedIcon={<VideoOff />}
        onClick={() => setCameraOff(value => !value)}
      >
        <Video />
      </GlassIconButton>
      <GlassIconButton
        label={sharing ? 'Stop sharing' : 'Share screen'}
        size="large"
        selected={sharing}
        onClick={() => setSharing(value => !value)}
      >
        <MonitorUp />
      </GlassIconButton>
      <GlassIconButton label="Chat" size="large" badge={2} badgeLabel="2 unread">
        <MessageSquare />
      </GlassIconButton>
      <GlassIconButton label="Participants" size="large" badge>
        <Users />
      </GlassIconButton>
      <GlassIconButton label="Leave call" size="large" variant="destructive">
        <PhoneOff />
      </GlassIconButton>
    </div>
  );
};

export const GlassIconButtonExample = () => (
  <>
    <Section title="GlassIconButton — variants">
      {variants.map(variant => (
        <div key={variant} style={row}>
          <Label>{variant}</Label>
          <GlassIconButton label="Settings" variant={variant}>
            <Settings />
          </GlassIconButton>
          <GlassIconButton label="Pinned" variant={variant} selected>
            <Pin />
          </GlassIconButton>
          <GlassIconButton label="Uploading" variant={variant} loading>
            <Paperclip />
          </GlassIconButton>
          <GlassIconButton label="Share (disabled)" variant={variant} disabled>
            <Share2 />
          </GlassIconButton>
        </div>
      ))}
    </Section>

    <Section title="GlassIconButton — sizes">
      {(['glass', 'contained'] as const).map(variant => (
        <div key={variant} style={row}>
          <Label>{variant}</Label>
          {sizes.map(size => (
            <GlassIconButton key={size} label={`${size} button`} variant={variant} size={size}>
              <Bell />
            </GlassIconButton>
          ))}
        </div>
      ))}
    </Section>

    <Section title="GlassIconButton — toggle (selectedIcon)">
      <ToggleDemo />
    </Section>

    <Section title="GlassIconButton — badges">
      <div style={row}>
        <Label>count</Label>
        <GlassIconButton label="Notifications" badge={4} badgeLabel="4 new">
          <Bell />
        </GlassIconButton>
        <Label>over max</Label>
        <GlassIconButton label="Notifications" badge={250} badgeLabel="250 new">
          <Bell />
        </GlassIconButton>
        <Label>dot</Label>
        <GlassIconButton label="Participants" badge badgeLabel="someone is waiting">
          <Users />
        </GlassIconButton>
      </div>
      <BadgeCounterDemo />
    </Section>

    <Section title="GlassIconButton — tooltips (hover or Tab to see)">
      <div style={row}>
        {sides.map(side => (
          <GlassIconButton key={side} label={`Tooltip ${side}`} tooltipSide={side}>
            <Settings />
          </GlassIconButton>
        ))}
        <GlassIconButton label="Attach" tooltip="Attach a file (max 2 GB)">
          <Paperclip />
        </GlassIconButton>
        <GlassIconButton label="No tooltip" tooltip={false}>
          <Bell />
        </GlassIconButton>
      </div>
    </Section>

    <Section title="GlassIconButton — as link">
      <div style={row}>
        <GlassIconButton label="Open GitHub (new tab)" href="https://github.com" target="_blank" variant="outline">
          <Github />
        </GlassIconButton>
        <GlassIconButton label="Go home" href="/" variant="text">
          <ExternalLink />
        </GlassIconButton>
      </div>
    </Section>

    <Section title="GlassIconButton — call controls">
      <CallControlsDemo />
    </Section>
  </>
);
