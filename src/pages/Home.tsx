import { LayoutGrid, LogIn, Plus } from 'lucide-react';
import { GlassButton, ThemeSwitcher, Wallpaper } from '@meetdrop/react-ui';

export const Home = () => (
  <Wallpaper
    style={{
      display: 'grid',
      placeItems: 'center',
      padding: 'var(--space-24)',
    }}
  >
    <ThemeSwitcher style={{ position: 'fixed', top: 'var(--space-16)', right: 'var(--space-16)' }} />
    <div
      style={{
        display: 'grid',
        gap: 'var(--space-16)',
        padding: 'var(--space-32)',
        textAlign: 'center',
        background: 'var(--glass-strong)',
        border: '1px solid var(--glass-edge)',
        borderRadius: 'var(--radius-xl)',
        boxShadow: 'var(--glass-shadow-strong)',
        backdropFilter: 'var(--glass-blur-strong)',
        WebkitBackdropFilter: 'var(--glass-blur-strong)',
      }}
    >
      <h1 style={{ margin: 0, font: 'var(--type-title-large)', color: 'var(--text-primary)' }}>
        MeetDrop
      </h1>
      <p style={{ margin: 0, font: 'var(--type-body-regular)', color: 'var(--text-secondary)' }}>
        Share files, chat and call directly.
      </p>
      <div style={{ display: 'flex', gap: 'var(--space-12)', justifyContent: 'center' }}>
        <GlassButton startIcon={<Plus />}>Create session</GlassButton>
        <GlassButton variant="glass" startIcon={<LogIn />}>
          Join session
        </GlassButton>
      </div>
      {import.meta.env.DEV && (
        <GlassButton variant="text" size="small" href="/dev/ui" startIcon={<LayoutGrid />}>
          Preview components
        </GlassButton>
      )}
    </div>
  </Wallpaper>
);
