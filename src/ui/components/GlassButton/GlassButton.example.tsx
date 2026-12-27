/**
 * GlassButton examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowRight, Download, Paperclip, Send } from 'lucide-react';
import { GlassButton } from './GlassButton';
import type { GlassButtonSize, GlassButtonVariant } from './GlassButton.types';

const variants: GlassButtonVariant[] = [
  'contained',
  'glass',
  'outline',
  'text',
  'link',
  'warning',
  'destructive',
];
const sizes: GlassButtonSize[] = ['large', 'medium', 'small', 'extrasmall'];

const row: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 'var(--space-12)',
  alignItems: 'center',
};

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section
    style={{
      display: 'grid',
      gap: 'var(--space-16)',
      padding: 'var(--space-24)',
      background: 'var(--glass-medium)',
      border: '1px solid var(--glass-edge)',
      borderRadius: 'var(--radius-xl)',
      boxShadow: 'var(--glass-shadow-medium)',
      backdropFilter: 'var(--glass-blur-medium)',
      WebkitBackdropFilter: 'var(--glass-blur-medium)',
    }}
  >
    <h2 style={{ margin: 0, font: 'var(--type-heading-18)', color: 'var(--text-primary)' }}>{title}</h2>
    {children}
  </section>
);

const Label = ({ children }: { children: ReactNode }) => (
  <span style={{ width: 96, font: 'var(--type-caption-semibold)', color: 'var(--text-secondary)' }}>
    {children}
  </span>
);

/** Click → loading → success → back to normal. */
const SendFileDemo = () => {
  const [state, setState] = useState<'idle' | 'loading' | 'success'>('idle');

  const send = () => {
    setState('loading');
    setTimeout(() => setState('success'), 1200);
    setTimeout(() => setState('idle'), 3200);
  };

  return (
    <GlassButton
      startIcon={<Send />}
      loading={state === 'loading'}
      severity={state === 'success' ? 'success' : 'default'}
      successLabel="Sent"
      onClick={send}
    >
      {state === 'loading' ? 'Sending…' : 'Send file'}
    </GlassButton>
  );
};

const ToggleGroupDemo = () => {
  const [view, setView] = useState<'files' | 'chat' | 'call'>('files');

  return (
    <div style={row}>
      {(['files', 'chat', 'call'] as const).map(item => (
        <GlassButton
          key={item}
          variant="glass"
          size="small"
          selected={view === item}
          onClick={() => setView(item)}
        >
          {item}
        </GlassButton>
      ))}
    </div>
  );
};

export const GlassButtonExample = () => (
  <>
    <Section title="GlassButton — variants">
      {variants.map(variant => (
        <div key={variant} style={row}>
          <Label>{variant}</Label>
          <GlassButton variant={variant}>Button</GlassButton>
          <GlassButton variant={variant} startIcon={<Paperclip />}>
            With icon
          </GlassButton>
          <GlassButton variant={variant} loading>
            Loading
          </GlassButton>
          <GlassButton variant={variant} disabled>
            Disabled
          </GlassButton>
          <GlassButton variant={variant} selected>
            Selected
          </GlassButton>
        </div>
      ))}
    </Section>

    <Section title="GlassButton — sizes">
      {(['contained', 'glass'] as const).map(variant => (
        <div key={variant} style={row}>
          <Label>{variant}</Label>
          {sizes.map(size => (
            <GlassButton key={size} variant={variant} size={size}>
              {size}
            </GlassButton>
          ))}
        </div>
      ))}
    </Section>

    <Section title="GlassButton — icons">
      <div style={row}>
        <GlassButton startIcon={<Send />}>Send</GlassButton>
        <GlassButton variant="glass" endIcon={<ArrowRight />}>
          Continue
        </GlassButton>
        <GlassButton variant="outline" startIcon={<Download />}>
          Download
        </GlassButton>
      </div>
    </Section>

    <Section title="GlassButton — success feedback">
      <div style={row}>
        <SendFileDemo />
        <GlassButton severity="success" successLabel="Copied">
          Copy link
        </GlassButton>
        <GlassButton variant="glass" severity="success" successLabel="Saved" successDuration={2000}>
          Save (2s)
        </GlassButton>
      </div>
    </Section>

    <Section title="GlassButton — selected (toggle group)">
      <ToggleGroupDemo />
    </Section>

    <Section title="GlassButton — as link & full width">
      <div style={row}>
        <GlassButton href="https://example.com" target="_blank" variant="link">
          Open link (new tab)
        </GlassButton>
        <GlassButton href="/" variant="outline" endIcon={<ArrowRight />}>
          Go home
        </GlassButton>
      </div>
      <GlassButton fullWidth startIcon={<Send />}>
        Full width
      </GlassButton>
    </Section>
  </>
);
