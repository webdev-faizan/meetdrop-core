/**
 * SelectMark examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState, type CSSProperties } from 'react';
import { FileText, Image, Video } from 'lucide-react';
import {
  ExampleLabel as Label,
  ExampleSection as Section,
  ExampleValue,
  exampleRow as row,
} from '../ExampleSection.example';
import { SelectMark } from './SelectMark';

const files = [
  { id: 'photo', name: 'beach-trip.jpg', size: '3.4 MB', icon: <Image size={20} /> },
  { id: 'video', name: 'demo-recording.mp4', size: '48 MB', icon: <Video size={20} /> },
  { id: 'doc', name: 'meeting-notes.pdf', size: '1.2 MB', icon: <FileText size={20} /> },
];

const fileRow: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--space-12)',
  width: '100%',
  padding: 'var(--space-12)',
  border: '1px solid var(--glass-edge)',
  borderRadius: 'var(--radius-lg)',
  background: 'var(--glass-cell)',
  color: 'var(--text-primary)',
  font: 'var(--type-body-medium)',
  textAlign: 'start',
  cursor: 'pointer',
};

/** SelectMark is decorative (aria-hidden): the button around it carries aria-pressed. */
const FilePickDemo = () => {
  const [picked, setPicked] = useState<string[]>(['photo']);
  const toggle = (id: string) =>
    setPicked(current => (current.includes(id) ? current.filter(x => x !== id) : [...current, id]));

  return (
    <div style={{ display: 'grid', gap: 'var(--space-8)', maxWidth: 420 }}>
      {files.map(file => (
        <button
          key={file.id}
          type="button"
          aria-pressed={picked.includes(file.id)}
          style={fileRow}
          onClick={() => toggle(file.id)}
        >
          <span aria-hidden>{file.icon}</span>
          <span style={{ flex: 1 }}>
            {file.name}
            <span style={{ display: 'block', font: 'var(--type-small)', color: 'var(--text-secondary)' }}>
              {file.size}
            </span>
          </span>
          <SelectMark selected={picked.includes(file.id)} />
        </button>
      ))}
      <ExampleValue>selected = {JSON.stringify(picked)}</ExampleValue>
    </div>
  );
};

export const SelectMarkExample = () => (
  <>
    <Section title="SelectMark — sizes & states">
      <div style={row}>
        <Label>medium</Label>
        <SelectMark />
        <SelectMark selected />
      </div>
      <div style={row}>
        <Label>small</Label>
        <SelectMark size="small" />
        <SelectMark size="small" selected />
      </div>
    </Section>

    <Section title="SelectMark — pick files to send">
      <FilePickDemo />
    </Section>
  </>
);
