import { useState } from 'react';
import { GlassButton, ThemeSwitcher, Wallpaper, type WallpaperVariant } from '@meetdrop/react-ui';
import { TypographyExample } from '@/ui/components/Typography/Typography.example';
import { ThrownFileExample } from '@/ui/components/ThrownFile/ThrownFile.example';
import { PeopleExample } from '@/ui/components/People/People.example';
import { LayoutExample } from '@/ui/layout/Layout.example';
import { DropAreaExample } from '@/ui/components/DropArea/DropArea.example';
import { GroupedListExample } from '@/ui/components/GroupedList/GroupedList.example';
import { QrCodeExample } from '@/ui/components/QrCode/QrCode.example';
import { ProgressBarExample } from '@/ui/components/ProgressBar/ProgressBar.example';
import { SkeletonExample } from '@/ui/components/Skeleton/Skeleton.example';
import { EmptyStateExample } from '@/ui/components/EmptyState/EmptyState.example';
import { LogoExample } from '@/ui/components/Logo/Logo.example';
import { GlassToastExample } from '@/ui/components/GlassToast/GlassToast.example';
import { GlassDialogExample } from '@/ui/components/GlassDialog/GlassDialog.example';
import { GlassCalendarExample } from '@/ui/components/GlassCalendar/GlassCalendar.example';
import { MessageBoxExample } from '@/ui/components/MessageBox/MessageBox.example';
import { PicturePickerExample } from '@/ui/components/PicturePicker/PicturePicker.example';
import { CodeInputExample } from '@/ui/components/CodeInput/CodeInput.example';
import { SegmentedControlExample } from '@/ui/components/SegmentedControl/SegmentedControl.example';
import { SelectMarkExample } from '@/ui/components/SelectMark/SelectMark.example';
import { GlassBadgeExample } from '@/ui/components/GlassBadge/GlassBadge.example';
import { GlassNoteExample } from '@/ui/components/GlassNote/GlassNote.example';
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
      <TypographyExample />
      <ThrownFileExample />
      <PeopleExample />
      <LayoutExample />
      <DropAreaExample />
      <GroupedListExample />
      <QrCodeExample />
      <ProgressBarExample />
      <SkeletonExample />
      <EmptyStateExample />
      <LogoExample />
      <GlassToastExample />
      <GlassDialogExample />
      <GlassCalendarExample />
      <MessageBoxExample />
      <PicturePickerExample />
      <CodeInputExample />
      <SegmentedControlExample />
      <SelectMarkExample />
      <GlassBadgeExample />
      <GlassNoteExample />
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
