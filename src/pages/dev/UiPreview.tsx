import { ThemeSwitcher } from '@meetdrop/react-ui';
import { GlassButtonExample } from '@/ui/components/GlassButton/GlassButton.example';
import { GlassInputExample } from '@/ui/components/GlassInput/GlassInput.example';

/** Dev-only page (/dev/ui) for previewing every UI component and state. */
export const UiPreview = () => (
  <main
    style={{
      minHeight: '100vh',
      padding: 'var(--space-32) var(--page-edge)',
      display: 'grid',
      gap: 'var(--space-24)',
      alignContent: 'start',
      background: 'radial-gradient(circle at 15% 10%, var(--brand-tint), transparent 55%), var(--bg-page)',
      color: 'var(--text-primary)',
    }}
  >
    <header style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-12)' }}>
      <h1 style={{ margin: 0, font: 'var(--type-title-large)', flex: 1 }}>UI preview</h1>
      <ThemeSwitcher />
    </header>

    <GlassButtonExample />
    <GlassInputExample />
  </main>
);
