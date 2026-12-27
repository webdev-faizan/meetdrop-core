/**
 * GlassNote examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState } from 'react';
import { Wifi } from 'lucide-react';
import { ExampleSection as Section, ExampleValue, exampleGrid } from '../ExampleSection.example';
import { GlassButton } from '../GlassButton/GlassButton';
import { GlassNote, type GlassNoteTone } from './GlassNote';

const tones: { tone: GlassNoteTone; heading: string; text: string }[] = [
  { tone: 'info', heading: 'Files stay on your devices', text: 'Nothing is uploaded to a server.' },
  { tone: 'success', heading: 'Transfer complete', text: '3 files sent to Ali.' },
  { tone: 'warning', heading: 'Large file', text: 'demo-recording.mp4 is 2.1 GB and may take a while.' },
  { tone: 'error', heading: 'Connection lost', text: 'The other device left the session.' },
];

/** Dismissible note with an action. */
const DismissDemo = () => {
  const [visible, setVisible] = useState(true);

  return (
    <div style={{ display: 'grid', gap: 'var(--space-8)' }}>
      {visible ? (
        <GlassNote
          tone="warning"
          heading="Camera permission blocked"
          action={
            <GlassButton variant="text" size="small" onClick={() => setVisible(false)}>
              Dismiss
            </GlassButton>
          }
        >
          Allow camera access in your browser settings to join with video.
        </GlassNote>
      ) : (
        <GlassButton variant="text" size="small" onClick={() => setVisible(true)}>
          Show note again
        </GlassButton>
      )}
      <ExampleValue>visible = {String(visible)}</ExampleValue>
    </div>
  );
};

export const GlassNoteExample = () => (
  <>
    <Section title="GlassNote — tones">
      <div style={exampleGrid}>
        {tones.map(({ tone, heading, text }) => (
          <GlassNote key={tone} tone={tone} heading={heading}>
            {text}
          </GlassNote>
        ))}
      </div>
    </Section>

    <Section title="GlassNote — options">
      <div style={exampleGrid}>
        <GlassNote tone="info">Without a heading — just a short message.</GlassNote>
        <GlassNote tone="info" icon={<Wifi size={20} />} heading="Same Wi-Fi only">
          Custom icon: nearby sharing needs both devices on the same network.
        </GlassNote>
        <GlassNote tone="success" icon={null} heading="No icon">
          Pass icon={'{null}'} to hide it.
        </GlassNote>
        <GlassNote
          tone="error"
          heading="Upload failed"
          action={
            <GlassButton variant="outline" size="small">
              Retry
            </GlassButton>
          }
        >
          meeting-notes.pdf could not be sent.
        </GlassNote>
      </div>
    </Section>

    <Section title="GlassNote — dismissible">
      <DismissDemo />
    </Section>
  </>
);
