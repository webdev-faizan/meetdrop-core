import { useState } from 'react';
import { GlassButton, ThemeSwitcher, Wallpaper, type WallpaperVariant } from '@meetdrop/react-ui';
import { TooltipExample } from '@/ui/components/Tooltip/Tooltip.example';
import { GlassPopoverExample } from '@/ui/components/GlassPopover/GlassPopover.example';
import { FormExample } from '@/ui/components/Form/Form.example';
import { GlassExample } from '@/ui/components/Glass/Glass.example';
import { GlassIconButtonExample } from '@/ui/components/GlassIconButton/GlassIconButton.example';
import { GlassInputExample } from '@/ui/components/GlassInput/GlassInput.example';
import { GlassButtonExample } from '@/ui/components/GlassButton/GlassButton.example';

const wallpapers: WallpaperVariant[] = ['default', 'soft'];

/** Dev-only page (/dev/ui) for previewing every UI component and state. */
export const UiPreview = () => {
  const [wallpaper, setWallpaper] = useState<WallpaperVariant>('default');

  return (
    <Wallpaper
      variant={wallpaper}
      style={{
        padding: 'var(--space-32) var(--page-edge)',
        display: 'grid',
        gap: 'var(--space-24)',
        alignContent: 'start',
      }}
    >
      <header style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--space-12)' }}>
        <h1 style={{ margin: 0, font: 'var(--type-title-large)', flex: 1 }}>UI preview</h1>
        {wallpapers.map(variant => (
          <GlassButton
            key={variant}
            variant="glass"
            size="small"
            selected={wallpaper === variant}
            onClick={() => setWallpaper(variant)}
          >
            {variant} wallpaper
          </GlassButton>
        ))}
        <ThemeSwitcher />
      </header>

      {/* Newest first — add each new component's example at the TOP of this list */}
      <TooltipExample />
      <GlassPopoverExample />
      <FormExample />
      <GlassExample />
      <GlassIconButtonExample />
      <GlassInputExample />
      <GlassButtonExample />
    </Wallpaper>
  );
};
