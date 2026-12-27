/**
 * ThrownFile examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Laptop, Smartphone, Tablet } from 'lucide-react';
import {
  ExampleLabel as Label,
  ExampleSection as Section,
  ExampleValue,
  exampleGrid,
  exampleRow as row,
} from '../ExampleSection.example';
import { ThrowableFile } from './ThrowableFile';
import { ThrowFileArea } from './ThrowFileArea';
import { ThrownFile } from './ThrownFile';
import { ThrowTarget, type ThrowTransfer } from './ThrowTarget';
import { formatFileSize } from './fileDetails';

const hint: CSSProperties = { margin: 0, font: 'var(--type-small)', color: 'var(--text-secondary)' };

const makeFile = (name: string, size: number, type: string) =>
  new File([new Uint8Array(Math.min(size, 1024))], name, { type });

/** File objects with fake sizes (content is tiny, size is what's displayed). */
const withSize = (file: File, size: number) => {
  Object.defineProperty(file, 'size', { value: size });
  return file;
};

const demoFiles = [
  withSize(makeFile('team-photo.jpg', 0, 'image/jpeg'), 3_400_000),
  withSize(makeFile('demo-recording.mp4', 0, 'video/mp4'), 248_000_000),
  withSize(makeFile('voice-note.m4a', 0, 'audio/mp4'), 820_000),
  withSize(makeFile('contract.pdf', 0, 'application/pdf'), 1_250_000),
];

const people = [
  { id: 'ali', name: "Ali's laptop", icon: <Laptop size={28} /> },
  { id: 'sara', name: "Sara's phone", icon: <Smartphone size={28} /> },
  { id: 'omar', name: "Omar's tablet", icon: <Tablet size={28} />, disabled: true },
];

const targetCard: CSSProperties = {
  display: 'grid',
  placeItems: 'center',
  gap: 'var(--space-8)',
  minHeight: 140,
  padding: 'var(--space-16)',
  borderRadius: 'var(--radius-xl)',
  border: '1px solid var(--glass-edge)',
  background: 'var(--glass-cell)',
  textAlign: 'center',
  font: 'var(--type-body-medium)',
  color: 'var(--text-primary)',
};

/** Full flow: pick up a file, throw it at a device, watch waiting → sending → delivered. */
const ThrowDemo = () => {
  const [transfers, setTransfers] = useState<Record<string, ThrowTransfer | undefined>>({});
  const [log, setLog] = useState<string[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const addLog = (line: string) => setLog(current => [line, ...current].slice(0, 5));

  const simulate = (files: File[], personId: string) => {
    const person = people.find(p => p.id === personId);
    const type = files[0]?.type;
    const total = files.reduce((sum, file) => sum + file.size, 0);
    const set = (transfer?: ThrowTransfer) => setTransfers(current => ({ ...current, [personId]: transfer }));
    const later = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));

    addLog(`${files.map(f => f.name).join(', ')} → ${person?.name ?? personId}`);
    set({ status: 'waiting', type });
    [0, 25, 50, 75, 100].forEach((value, step) =>
      later(900 + step * 400, () =>
        set({ status: 'sending', value, type, detail: `${formatFileSize((total * value) / 100)} of ${formatFileSize(total)}` }),
      ),
    );
    later(3100, () => set({ status: 'delivered', type }));
    later(5000, () => set(undefined));
  };

  const cancel = (personId: string) => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setTransfers(current => ({ ...current, [personId]: undefined }));
    addLog(`Cancelled sending to ${people.find(p => p.id === personId)?.name}`);
  };

  return (
    <div style={{ display: 'grid', gap: 'var(--space-12)' }}>
      <ThrowFileArea
        onThrow={simulate}
        onThrowToAll={files => {
          people.filter(p => !p.disabled).forEach(p => simulate(files, p.id));
        }}
        onReject={rejected => addLog(`Rejected: ${rejected.map(r => `${r.name} (${r.reason})`).join(', ')}`)}
        maxSize={500_000_000}
        style={{ display: 'grid', gap: 'var(--space-16)', paddingBottom: 'var(--space-64)' }}
      >
        <div style={exampleGrid}>
          {people.map(person => (
            <ThrowTarget
              key={person.id}
              id={person.id}
              name={person.name}
              disabled={person.disabled}
              transfer={transfers[person.id]}
              onCancel={() => cancel(person.id)}
            >
              <div style={{ ...targetCard, opacity: person.disabled ? 0.5 : 1 }}>
                {person.icon}
                <span>{person.name}</span>
                {person.disabled && <span style={hint}>Offline</span>}
              </div>
            </ThrowTarget>
          ))}
        </div>
        <div style={row}>
          {demoFiles.map(file => (
            <ThrowableFile key={file.name} file={file} />
          ))}
          <ThrowableFile file={withSize(makeFile('locked.zip', 0, 'application/zip'), 10_000)} disabled />
        </div>
      </ThrowFileArea>
      <ExampleValue>log = {log.length ? log.join('  |  ') : '—'}</ExampleValue>
    </div>
  );
};

export const ThrownFileExample = () => (
  <>
    <Section title="ThrownFile — throw files to people">
      <p style={hint}>
        Mouse: press a file and drag it onto a device, then let go. Touch: press and hold, then drag. Keyboard: Tab to a
        file, press Enter to pick it up, arrow keys to choose a device, Enter to send, Escape to cancel. Drop in the empty
        area below the devices to send to everyone. You can also drag real files from your desktop onto a device.
      </p>
      <ThrowDemo />
    </Section>

    <Section title="ThrownFile — card (holding)">
      <div style={row}>
        <ThrownFile name="team-photo.jpg" size={3_400_000} type="image/jpeg" />
        <ThrownFile name="demo-recording.mp4" size={248_000_000} type="video/mp4" />
        <ThrownFile name="voice-note.m4a" size={820_000} type="audio/mp4" />
        <ThrownFile name="contract.pdf" size={1_250_000} type="application/pdf" />
        <ThrownFile name="3 files" size={5_470_000} type="image/png" />
        <ThrownFile name="no-size.txt" type="text/plain" />
      </div>
    </Section>

    <Section title="ThrownFile — flying icon">
      <div style={row}>
        {[
          ['image', 'image/png'],
          ['video', 'video/mp4'],
          ['audio', 'audio/mpeg'],
          ['other', 'application/pdf'],
        ].map(([label, type]) => (
          <div key={label} style={{ display: 'grid', justifyItems: 'center', gap: 'var(--space-8)' }}>
            <ThrownFile name="" type={type} state="flying" />
            <Label>{label}</Label>
          </div>
        ))}
      </div>
    </Section>

    <Section title="formatFileSize">
      <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
        {[0, 512, 1_500, 820_000, 3_400_000, 248_000_000, 4_700_000_000, 2_000_000_000_000].map(bytes => (
          <ExampleValue key={bytes}>
            formatFileSize({bytes.toLocaleString('en-US')}) = "{formatFileSize(bytes)}"
          </ExampleValue>
        ))}
      </div>
    </Section>
  </>
);
