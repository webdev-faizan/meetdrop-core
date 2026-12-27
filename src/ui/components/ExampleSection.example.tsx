/**
 * Shared layout helpers for *.example.tsx files (the /dev/ui preview page).
 * Not part of the library.
 */
import type { CSSProperties, ReactNode } from 'react';

export const exampleRow: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 'var(--space-12)',
  alignItems: 'center',
};

export const exampleGrid: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
  gap: 'var(--space-16)',
  alignItems: 'start',
};

// Plain styles on purpose (not <Glass>): Glass removes blur from glass nested inside it,
// which would hide the real look of the components shown in each section.
export const ExampleSection = ({ title, children }: { title: string; children: ReactNode }) => (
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

export const ExampleLabel = ({ children }: { children: ReactNode }) => (
  <span style={{ width: 96, font: 'var(--type-caption-semibold)', color: 'var(--text-secondary)' }}>
    {children}
  </span>
);

export const ExampleValue = ({ children }: { children: ReactNode }) => (
  <code style={{ font: 'var(--type-mono)', color: 'var(--text-secondary)' }}>{children}</code>
);
