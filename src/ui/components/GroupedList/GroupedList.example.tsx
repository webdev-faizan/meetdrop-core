/**
 * GroupedList / ListRow examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState } from 'react';
import {
  Bell,
  Camera,
  Copy,
  HelpCircle,
  Laptop,
  LogOut,
  Mic,
  Smartphone,
  Trash2,
  Wifi,
} from 'lucide-react';
import {
  ExampleSection as Section,
  ExampleValue,
  exampleGrid,
} from '../ExampleSection.example';
import { GlassIconButton } from '../GlassIconButton/GlassIconButton';
import { GlassSwitch } from '../Form/GlassSwitch/GlassSwitch';
import { GroupedList } from './GroupedList';
import { ListRow } from './ListRow';

const avatar = (initials: string) => (
  <span
    aria-hidden
    style={{
      display: 'grid',
      placeItems: 'center',
      width: 36,
      height: 36,
      borderRadius: 'var(--radius-full)',
      background: 'var(--brand-tint)',
      color: 'var(--brand-text)',
      font: 'var(--type-caption-semibold)',
    }}
  >
    {initials}
  </span>
);

/** Settings rows: tapping the title toggles the switch via labelFor. */
const SettingsDemo = () => {
  const [camera, setCamera] = useState(true);
  const [mic, setMic] = useState(false);

  return (
    <div style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <GroupedList label="When I join" footer="Applies to every new session.">
        <ListRow
          startIcon={<Camera />}
          title="Camera on"
          description="Start with video"
          labelFor="example-camera"
          end={<GlassSwitch id="example-camera" checked={camera} onCheckedChange={setCamera} />}
        />
        <ListRow
          startIcon={<Mic />}
          title="Microphone on"
          labelFor="example-mic"
          end={<GlassSwitch id="example-mic" checked={mic} onCheckedChange={setMic} />}
        />
        <ListRow
          startIcon={<Bell />}
          title="Notifications"
          description="Blocked by your browser"
          disabled
          end={<GlassSwitch aria-label="Notifications" disabled />}
        />
      </GroupedList>
      <ExampleValue>
        camera = {String(camera)} · mic = {String(mic)}
      </ExampleValue>
    </div>
  );
};

/** Selectable rows: one device is chosen at a time. */
const DevicesDemo = () => {
  const [device, setDevice] = useState('laptop');
  const devices = [
    { id: 'laptop', title: 'Faizan’s laptop', description: 'Same Wi-Fi · 2 m away', icon: <Laptop /> },
    { id: 'phone', title: 'Pixel 8', description: 'Same Wi-Fi', icon: <Smartphone /> },
    { id: 'tablet', title: 'iPad', description: 'Out of range', icon: <Wifi />, disabled: true },
  ];

  return (
    <div style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <GroupedList label="Nearby devices">
        {devices.map(item => (
          <ListRow
            key={item.id}
            startIcon={item.icon}
            title={item.title}
            description={item.description}
            selected={device === item.id}
            disabled={item.disabled}
            onClick={() => setDevice(item.id)}
          />
        ))}
      </GroupedList>
      <ExampleValue>selected = "{device}"</ExampleValue>
    </div>
  );
};

export const GroupedListExample = () => (
  <>
    <Section title="GroupedList — settings with switches">
      <div style={exampleGrid}>
        <SettingsDemo />
        <DevicesDemo />
      </div>
    </Section>

    <Section title="GroupedList — people, links & end actions">
      <div style={exampleGrid}>
        <GroupedList label="In this session">
          <ListRow
            avatar={avatar('SK')}
            title="Sara Khan"
            description="Host · speaking"
            onClick={() => undefined}
          />
          <ListRow
            avatar={avatar('AR')}
            title="Ali Raza"
            description="Joined 2 min ago"
            end={
              <GlassIconButton label="Copy Ali’s invite" variant="text" size="small">
                <Copy />
              </GlassIconButton>
            }
          />
          <ListRow avatar={avatar('MJ')} title="Maya J." description="Waiting to join" showChevron />
        </GroupedList>

        <GroupedList aria-label="Help links">
          <ListRow startIcon={<HelpCircle />} title="Help centre" href="https://example.com" target="_blank" />
          <ListRow title="Privacy" description="How encryption works" href="/" />
          <ListRow title="Not a link (plain row)" />
        </GroupedList>
      </div>
    </Section>

    <Section title="GroupedList — destructive rows">
      <GroupedList label="Danger zone" footer="These actions can’t be undone.">
        <ListRow startIcon={<Trash2 />} title="Delete shared files" destructive onClick={() => undefined} />
        <ListRow startIcon={<LogOut />} title="Leave session" destructive onClick={() => undefined} />
      </GroupedList>
    </Section>
  </>
);
