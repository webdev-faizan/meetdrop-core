import { GlassButton } from '@meetdrop/react-ui';

export const Home = () => (
  <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 'var(--md-space-6)' }}>
    <div style={{ display: 'grid', gap: 'var(--md-space-4)', textAlign: 'center' }}>
      <h1 style={{ margin: 0, fontSize: 'var(--md-text-2xl)' }}>MeetDrop</h1>
      <p style={{ margin: 0, color: 'var(--md-color-text-muted)' }}>
        Share files, chat and call — directly, privately.
      </p>
      <div style={{ display: 'flex', gap: 'var(--md-space-3)', justifyContent: 'center' }}>
        <GlassButton size="lg">Create session</GlassButton>
        <GlassButton size="lg" variant="glass">
          Join session
        </GlassButton>
      </div>
    </div>
  </main>
);
