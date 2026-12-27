import { GlassButton, useTheme, type Theme } from '@meetdrop/react-ui';

const variants = ['primary', 'glass', 'ghost', 'danger'] as const;
const sizes = ['sm', 'md', 'lg'] as const;
const themes: Theme[] = ['light', 'dark', 'system'];

/** Dev-only page (/dev/ui) for previewing every UI component and state. */
export const UiPreview = () => {
  const { theme, setTheme } = useTheme();

  return (
    <main
      style={{
        minHeight: '100vh',
        padding: 'var(--md-space-8)',
        display: 'grid',
        gap: 'var(--md-space-8)',
        alignContent: 'start',
        background:
          'radial-gradient(circle at 20% 20%, var(--md-color-brand-soft), transparent 50%), var(--md-color-bg)',
      }}
    >
      <header style={{ display: 'flex', alignItems: 'center', gap: 'var(--md-space-3)' }}>
        <h1 style={{ margin: 0, fontSize: 'var(--md-text-xl)', flex: 1 }}>UI preview</h1>
        {themes.map(t => (
          <GlassButton key={t} size="sm" variant={theme === t ? 'primary' : 'glass'} onClick={() => setTheme(t)}>
            {t}
          </GlassButton>
        ))}
      </header>

      <section style={{ display: 'grid', gap: 'var(--md-space-4)' }}>
        <h2 style={{ margin: 0, fontSize: 'var(--md-text-lg)' }}>GlassButton</h2>
        {variants.map(variant => (
          <div key={variant} style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--md-space-3)', alignItems: 'center' }}>
            {sizes.map(size => (
              <GlassButton key={size} variant={variant} size={size}>
                {variant} {size}
              </GlassButton>
            ))}
            <GlassButton variant={variant} loading>
              Loading
            </GlassButton>
            <GlassButton variant={variant} disabled>
              Disabled
            </GlassButton>
          </div>
        ))}
      </section>
    </main>
  );
};
