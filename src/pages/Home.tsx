import { ThemeSwitcher } from '@meetdrop/react-ui';

export const Home = () => (
  <main
    style={{
      minHeight: '100vh',
      display: 'grid',
      placeItems: 'center',
      padding: 'var(--space-24)',
      background: 'var(--brand-gradient)',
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
      }}
    >
      <h1 style={{ margin: 0, font: 'var(--type-title-large)', color: 'var(--text-primary)' }}>
        MeetDrop
      </h1>
      <p style={{ margin: 0, font: 'var(--type-body-regular)', color: 'var(--text-secondary)' }}>
        Share files, chat and call directly.
      </p>
      <button
        type="button"
        style={{
          height: 'var(--control-height)',
          padding: '0 var(--space-24)',
          border: 0,
          borderRadius: 'var(--radius-full)',
          background: 'var(--brand-gradient)',
          boxShadow: 'var(--brand-shadow)',
          color: 'var(--on-brand)',
          font: 'var(--type-label-button)',
        }}
      >
        Test button
      </button>
    </div>
  </main>
);
