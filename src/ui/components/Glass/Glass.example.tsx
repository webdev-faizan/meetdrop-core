/**
 * Glass examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import type { CSSProperties, ReactNode } from 'react';
import { Download, FileText, Home, MessageSquare, Settings, Users, X } from 'lucide-react';
import { ExampleSection as Section, exampleGrid } from '../ExampleSection.example';
import { GlassButton } from '../GlassButton/GlassButton';
import { GlassIconButton } from '../GlassIconButton/GlassIconButton';
import { Glass } from './Glass';
import type { GlassPadding, GlassRadius, GlassVariant } from './Glass.types';

const variants: { variant: GlassVariant; use: string }[] = [
  { variant: 'light', use: 'Subtle panels over busy backgrounds' },
  { variant: 'medium', use: 'Default cards and sections' },
  { variant: 'strong', use: 'Important content, dialogs, toolbars' },
  { variant: 'overlay', use: 'Menus, popovers, dropdowns' },
  { variant: 'cell', use: 'Rows and items inside another glass' },
];
const radii: GlassRadius[] = ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', 'full'];
const paddings: GlassPadding[] = [8, 16, 24, 32];

const title: CSSProperties = { margin: 0, font: 'var(--type-heading-16)' };
const caption: CSSProperties = { margin: 0, font: 'var(--type-small)', color: 'var(--text-secondary)' };
const stack: CSSProperties = { display: 'grid', gap: 'var(--space-8)' };
const rowCenter: CSSProperties = { display: 'flex', alignItems: 'center', gap: 'var(--space-12)' };

const Tile = ({ children }: { children: ReactNode }) => (
  <span style={{ font: 'var(--type-caption-semibold)', color: 'var(--text-secondary)' }}>{children}</span>
);

/** File transfer card: strong glass with cell rows inside. */
const FileTransferCard = () => (
  <Glass as="article" variant="strong" radius="2xl" padding={20} style={stack}>
    <div style={rowCenter}>
      <h3 style={{ ...title, flex: 1 }}>Incoming files</h3>
      <GlassIconButton label="Dismiss" variant="text" size="small">
        <X />
      </GlassIconButton>
    </div>
    {[
      { name: 'design-v2.fig', size: '24.1 MB' },
      { name: 'meeting-notes.pdf', size: '1.2 MB' },
    ].map(file => (
      <Glass key={file.name} variant="cell" radius="lg" padding={12} style={rowCenter}>
        <FileText size={20} aria-hidden />
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ margin: 0, font: 'var(--type-body-medium)' }}>{file.name}</p>
          <p style={caption}>{file.size}</p>
        </div>
        <GlassIconButton label={`Download ${file.name}`} variant="contained" size="small">
          <Download />
        </GlassIconButton>
      </Glass>
    ))}
    <GlassButton fullWidth size="medium">
      Accept all
    </GlassButton>
  </Glass>
);

/** Sidebar navigation: `as="nav"` for correct semantics. */
const SidebarNav = () => (
  <Glass
    as="nav"
    aria-label="Example navigation"
    variant="medium"
    radius="3xl"
    padding={12}
    style={{ display: 'grid', gap: 'var(--space-4)' }}
  >
    {[
      { icon: <Home size={18} />, label: 'Home', active: true },
      { icon: <MessageSquare size={18} />, label: 'Chat' },
      { icon: <Users size={18} />, label: 'People' },
      { icon: <Settings size={18} />, label: 'Settings' },
    ].map(item => (
      <GlassButton
        key={item.label}
        variant="text"
        size="medium"
        fullWidth
        selected={item.active}
        startIcon={item.icon}
        style={{ justifyContent: 'flex-start' }}
      >
        {item.label}
      </GlassButton>
    ))}
  </Glass>
);

/** Dropdown menu: overlay glass as a list. */
const OverlayMenu = () => (
  <Glass
    as="ul"
    role="menu"
    aria-label="Example menu"
    variant="overlay"
    radius="xl"
    padding={8}
    style={{ listStyle: 'none', margin: 0, display: 'grid', gap: 'var(--space-4)', width: 220 }}
  >
    {['Copy invite link', 'Show QR code', 'Session settings'].map(item => (
      <li key={item} role="none">
        <GlassButton role="menuitem" variant="text" size="small" fullWidth style={{ justifyContent: 'flex-start' }}>
          {item}
        </GlassButton>
      </li>
    ))}
  </Glass>
);

export const GlassExample = () => (
  <>
    <Section title="Glass — variants">
      <div style={exampleGrid}>
        {variants.map(({ variant, use }) => (
          <Glass key={variant} variant={variant} radius="xl" padding={20} style={stack}>
            <h3 style={title}>{variant}</h3>
            <p style={caption}>{use}</p>
          </Glass>
        ))}
      </div>
    </Section>

    <Section title="Glass — radius">
      <div style={exampleGrid}>
        {radii.map(radius => (
          <Glass
            key={radius}
            variant="strong"
            radius={radius}
            padding={16}
            style={{ textAlign: 'center' }}
          >
            <Tile>radius="{radius}"</Tile>
          </Glass>
        ))}
      </div>
    </Section>

    <Section title="Glass — padding">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-12)', alignItems: 'start' }}>
        {paddings.map(padding => (
          <Glass key={padding} variant="strong" radius="lg" padding={padding}>
            <Tile>padding={'{' + padding + '}'}</Tile>
          </Glass>
        ))}
      </div>
    </Section>

    <Section title="Glass — nested (inner glass drops its own blur)">
      <Glass variant="light" radius="2xl" padding={24} style={stack}>
        <Tile>light</Tile>
        <Glass variant="medium" radius="xl" padding={20} style={stack}>
          <Tile>medium inside light</Tile>
          <Glass variant="strong" radius="lg" padding={16}>
            <Tile>strong inside medium</Tile>
          </Glass>
        </Glass>
      </Glass>
    </Section>

    <Section title="Glass — real layouts">
      <div style={exampleGrid}>
        <FileTransferCard />
        <SidebarNav />
        <OverlayMenu />
      </div>
    </Section>
  </>
);
