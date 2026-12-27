/**
 * GlassBadge examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState } from 'react';
import { CircleCheck, Clock, Lock, TriangleAlert, Wifi } from 'lucide-react';
import {
  ExampleLabel as Label,
  ExampleSection as Section,
  ExampleValue,
  exampleRow as row,
} from '../ExampleSection.example';
import { GlassButton } from '../GlassButton/GlassButton';
import { GlassBadge, type GlassBadgeTone } from './GlassBadge';

const tones: GlassBadgeTone[] = ['neutral', 'success', 'warning', 'error', 'info'];

const STATUS: Record<'waiting' | 'sending' | 'sent' | 'failed', { tone: GlassBadgeTone; text: string }> = {
  waiting: { tone: 'neutral', text: 'Waiting' },
  sending: { tone: 'info', text: 'Sending 42%' },
  sent: { tone: 'success', text: 'Sent' },
  failed: { tone: 'error', text: 'Failed' },
};

/** Transfer status that cycles through tones. */
const TransferStatusDemo = () => {
  const order = ['waiting', 'sending', 'sent', 'failed'] as const;
  const [index, setIndex] = useState(0);
  const status = STATUS[order[index]];

  return (
    <div style={row}>
      <GlassBadge tone={status.tone} dot>
        {status.text}
      </GlassBadge>
      <GlassButton variant="text" size="small" onClick={() => setIndex(i => (i + 1) % order.length)}>
        Next status
      </GlassButton>
      <ExampleValue>tone = "{status.tone}"</ExampleValue>
    </div>
  );
};

export const GlassBadgeExample = () => (
  <>
    <Section title="GlassBadge — tones">
      {tones.map(tone => (
        <div key={tone} style={row}>
          <Label>{tone}</Label>
          <GlassBadge tone={tone}>{tone}</GlassBadge>
          <GlassBadge tone={tone} dot>
            With dot
          </GlassBadge>
          <GlassBadge tone={tone} size="small">
            Small
          </GlassBadge>
          <GlassBadge tone={tone} size="small" dot>
            Small dot
          </GlassBadge>
        </div>
      ))}
    </Section>

    <Section title="GlassBadge — with icons">
      <div style={row}>
        <GlassBadge tone="success" startIcon={<Lock size={14} />}>
          Encrypted
        </GlassBadge>
        <GlassBadge tone="info" startIcon={<Wifi size={14} />}>
          Local network
        </GlassBadge>
        <GlassBadge tone="warning" startIcon={<Clock size={14} />}>
          Expires in 10 min
        </GlassBadge>
        <GlassBadge tone="error" startIcon={<TriangleAlert size={14} />}>
          Connection lost
        </GlassBadge>
        <GlassBadge startIcon={<CircleCheck size={14} />} size="small">
          Host
        </GlassBadge>
      </div>
    </Section>

    <Section title="GlassBadge — live status">
      <TransferStatusDemo />
    </Section>
  </>
);
