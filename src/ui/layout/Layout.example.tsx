/**
 * Layout examples (AppShell, GlassSidebar, TabBarTablet, GlassTabBar) — rendered on /dev/ui.
 * Not exported from the library; for development and documentation only.
 */
import { useState, type CSSProperties, type ReactNode } from 'react';
import { FolderOpen, Home, MessageSquare, Radar, Settings, Video } from 'lucide-react';
import {
  ExampleLabel as Label,
  ExampleSection as Section,
  ExampleValue,
} from '../components/ExampleSection.example';
import { Logo } from '../components/Logo';
import { AppShell } from './AppShell';
import { GlassSidebar } from './GlassSidebar';
import { GlassTabBar } from './GlassTabBar';
import type { NavigationItem } from './Navigation';
import { TabBarTablet } from './TabBarTablet';

const items: NavigationItem[] = [
  { value: 'home', label: 'Home', icon: <Home /> },
  { value: 'sessions', label: 'Sessions', icon: <Video />, badge: 2, badgeLabel: '2 live sessions' },
  { value: 'files', label: 'Files', icon: <FolderOpen /> },
  { value: 'chat', label: 'Chat', icon: <MessageSquare />, badge: true, badgeLabel: 'unread messages' },
  { value: 'nearby', label: 'Nearby', icon: <Radar />, phone: 'hidden' },
  { value: 'settings', label: 'Settings', icon: <Settings />, phone: 'separate' },
];

const hint: CSSProperties = { margin: 0, font: 'var(--type-small)', color: 'var(--text-secondary)' };

/**
 * Bounded preview frame. `transform` makes position: fixed children (the phone tab bar)
 * stick to this frame instead of the browser window.
 */
const Frame = ({ height = 420, width, children }: { height?: number; width?: number; children: ReactNode }) => (
  <div
    style={{
      position: 'relative',
      height,
      width: width ?? '100%',
      maxWidth: '100%',
      overflow: 'hidden',
      borderRadius: 'var(--radius-2xl)',
      border: '1px solid var(--glass-edge)',
      background: 'var(--bg-sunken)',
      transform: 'translateZ(0)',
    }}
  >
    {children}
  </div>
);

const Account = () => (
  <span
    aria-label="Your account"
    role="img"
    style={{
      display: 'grid',
      placeItems: 'center',
      width: 40,
      height: 40,
      borderRadius: 'var(--radius-full)',
      background: 'var(--brand-tint)',
      color: 'var(--brand-text)',
      font: 'var(--type-body-semibold)',
    }}
  >
    F
  </span>
);

const PageContent = ({ page }: { page: string }) => {
  const item = items.find(entry => entry.value === page);
  return (
    <div style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <h2 style={{ margin: 0, font: 'var(--type-title-large)' }}>{item?.label}</h2>
      <p style={hint}>Page content goes here.</p>
    </div>
  );
};

export const LayoutExample = () => {
  const [page, setPage] = useState('home');
  const select = (item: NavigationItem) => setPage(item.value);

  return (
    <>
      <Section title="Layout — AppShell (responsive)">
        <p style={hint}>
          AppShell picks the navigation by <strong>browser window</strong> width: under 768px a floating phone tab bar at the
          bottom, 768–1023px a tablet bar at the top, 1024px and up a sidebar on the left. Resize the window to see it switch.
        </p>
        <Frame height={460}>
          <AppShell items={items} value={page} onSelect={select} account={<Account />}>
            <PageContent page={page} />
          </AppShell>
        </Frame>
        <ExampleValue>value = "{page}" (shared by every bar on this page)</ExampleValue>
      </Section>

      <Section title="Layout — each navigation on its own">
        <p style={hint}>Shown directly, so all three are visible at any window width.</p>

        <Label>GlassSidebar</Label>
        <Frame height={460}>
          <div style={{ height: '100%', padding: 'var(--space-16)', boxSizing: 'border-box' }}>
            <GlassSidebar items={items} value={page} onSelect={select} logo={<Logo size={34} />} footer={<Account />} />
          </div>
        </Frame>

        <Label>TabBarTablet</Label>
        <Frame height={104}>
          <div style={{ padding: 'var(--space-24) var(--space-16)' }}>
            <TabBarTablet items={items} value={page} onSelect={select} logo={<Logo size={32} />} />
          </div>
        </Frame>

        <Label>GlassTabBar (phone)</Label>
        <p style={hint}>
          "Nearby" has <code>phone: 'hidden'</code>, and "Settings" has <code>phone: 'separate'</code> (its own round button).
        </p>
        <Frame height={120} width={420}>
          <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--space-24) var(--space-16)' }}>
            <GlassTabBar items={items} value={page} onSelect={select} />
          </div>
        </Frame>
      </Section>
    </>
  );
};
