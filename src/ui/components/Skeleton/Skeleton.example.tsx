/**
 * Skeleton examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import {
  ExampleLabel as Label,
  ExampleSection as Section,
  ExampleValue,
  exampleGrid,
  exampleRow as row,
} from '../ExampleSection.example';
import { Glass } from '../Glass/Glass';
import { GlassButton } from '../GlassButton/GlassButton';
import { Skeleton, SkeletonList } from './Skeleton';

const participants = [
  { name: 'Faizan', role: 'Host' },
  { name: 'Aisha', role: 'Presenting' },
  { name: 'Leo', role: 'Muted' },
];

/** Loads for 1.5 s, then swaps the skeleton for real content. */
const LoadingDemo = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <div style={{ display: 'grid', gap: 'var(--space-12)' }}>
      <div style={row}>
        <GlassButton size="small" variant="glass" startIcon={<RefreshCw />} onClick={() => setLoading(true)} disabled={loading}>
          Reload participants
        </GlassButton>
        <ExampleValue>loading = {String(loading)}</ExampleValue>
      </div>
      <Glass variant="strong" radius="2xl" padding={16} style={{ maxWidth: 420 }}>
        {loading ? (
          <SkeletonList rows={participants.length} label="Loading participants" />
        ) : (
          <div style={{ display: 'grid', gap: 'var(--space-12)' }}>
            {participants.map(person => (
              <div key={person.name} style={row}>
                <span
                  aria-hidden
                  style={{
                    display: 'grid',
                    placeItems: 'center',
                    width: 44,
                    height: 44,
                    borderRadius: 'var(--radius-full)',
                    background: 'var(--brand-tint)',
                    color: 'var(--brand-text)',
                    font: 'var(--type-body-semibold)',
                  }}
                >
                  {person.name[0]}
                </span>
                <div>
                  <p style={{ margin: 0, font: 'var(--type-body-medium)' }}>{person.name}</p>
                  <p style={{ margin: 0, font: 'var(--type-small)', color: 'var(--text-secondary)' }}>{person.role}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Glass>
    </div>
  );
};

export const SkeletonExample = () => (
  <>
    <Section title="Skeleton — shapes & sizes">
      <div style={{ display: 'grid', gap: 'var(--space-12)', maxWidth: 420 }}>
        <div style={row}>
          <Label>text line</Label>
          <Skeleton width={220} />
        </div>
        <div style={row}>
          <Label>small text</Label>
          <Skeleton width={140} height={10} />
        </div>
        <div style={row}>
          <Label>heading</Label>
          <Skeleton width={180} height={22} />
        </div>
        <div style={row}>
          <Label>circle</Label>
          <Skeleton circle width={24} height={24} />
          <Skeleton circle width={44} height={44} />
          <Skeleton circle width={64} height={64} />
        </div>
        <div style={row}>
          <Label>full width</Label>
          <div style={{ flex: 1 }}>
            <Skeleton />
          </div>
        </div>
        <div style={row}>
          <Label>image</Label>
          <Skeleton width={200} height={120} />
        </div>
      </div>
    </Section>

    <Section title="Skeleton — compositions">
      <div style={exampleGrid}>
        <Glass variant="strong" radius="2xl" padding={16}>
          <SkeletonList rows={3} label="Loading sessions" />
        </Glass>
        <Glass variant="strong" radius="2xl" padding={16}>
          <SkeletonList rows={4} showAvatar={false} label="Loading files" />
        </Glass>
        <Glass variant="strong" radius="2xl" padding={16} style={{ display: 'grid', gap: 'var(--space-12)' }}>
          <Skeleton height={140} />
          <Skeleton width="70%" height={18} />
          <Skeleton width="40%" height={12} />
        </Glass>
      </div>
    </Section>

    <Section title="Skeleton — loading then content">
      <LoadingDemo />
    </Section>
  </>
);
