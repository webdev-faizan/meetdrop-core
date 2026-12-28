import { useState } from 'react';
import {
  ExampleLabel as Label,
  ExampleSection as Section,
  ExampleValue,
  exampleRow as row,
} from '../ExampleSection.example';
import { GlassButton } from '../GlassButton/GlassButton';
import { Typography } from './Typography';
import type { TypographyColor, TypographyVariant } from './Typography.types';

const variants: { variant: TypographyVariant; text: string }[] = [
  { variant: 'display', text: 'Drop it here' },
  { variant: 'titleLarge', text: 'Settings' },
  { variant: 'titleSecondary', text: 'Recent transfers' },
  { variant: 'titleActive', text: 'Nearby devices' },
  { variant: 'heading18', text: 'Your profile' },
  { variant: 'heading16', text: 'Notifications' },
  { variant: 'bodyRegular', text: 'Files stay on your devices and are never uploaded.' },
  { variant: 'bodyMedium', text: 'Files stay on your devices and are never uploaded.' },
  { variant: 'bodySemibold', text: 'Files stay on your devices and are never uploaded.' },
  { variant: 'bodyBold', text: 'Files stay on your devices and are never uploaded.' },
  { variant: 'row', text: 'Ali’s MacBook Pro' },
  { variant: 'labelButton', text: 'Send file' },
  { variant: 'captionRegular', text: 'Last seen 2 minutes ago' },
  { variant: 'captionSemibold', text: 'Last seen 2 minutes ago' },
  { variant: 'captionBold', text: 'Last seen 2 minutes ago' },
  { variant: 'small', text: '3 files · 24.6 MB' },
  { variant: 'labelChip', text: 'Same Wi-Fi' },
  { variant: 'badge', text: '99+' },
  { variant: 'micro', text: 'BETA' },
  { variant: 'otpDigit', text: '482 913' },
  { variant: 'mono', text: 'meetdrop.app/r/8F3K-2QPL' },
];

const colors: TypographyColor[] = [
  'primary',
  'secondary',
  'brand',
  'success',
  'error',
  'warning',
  'info',
  'disabled',
];

const LONG_TEXT =
  'quarterly-planning-meeting-recording-final-version-with-subtitles-and-chapter-markers.mp4 is ready to send to everyone in the room.';

const ClampDemo = () => {
  const [lines, setLines] = useState(1);

  return (
    <div style={{ display: 'grid', gap: 'var(--space-8)', maxWidth: 360 }}>
      <Typography lines={lines}>{LONG_TEXT}</Typography>
      <div style={row}>
        {[1, 2, 3].map(n => (
          <GlassButton
            key={n}
            variant="glass"
            size="small"
            selected={lines === n}
            onClick={() => setLines(n)}
          >
            {n} {n === 1 ? 'line' : 'lines'}
          </GlassButton>
        ))}
        <ExampleValue>lines = {lines}</ExampleValue>
      </div>
    </div>
  );
};

export const TypographyExample = () => (
  <>
    <Section title="Typography — variants">
      {variants.map(({ variant, text }) => (
        <div key={variant} style={row}>
          <Label>{variant}</Label>
          <Typography variant={variant}>{text}</Typography>
        </div>
      ))}
    </Section>

    <Section title="Typography — colors">
      {colors.map(color => (
        <div key={color} style={row}>
          <Label>{color}</Label>
          <Typography color={color}>Transfer complete</Typography>
        </div>
      ))}
      <div style={row}>
        <Label>inverse</Label>
        <div
          style={{
            display: 'grid',
            gap: 'var(--space-4)',
            padding: 'var(--space-12) var(--space-16)',
            background: 'var(--bg-ink)',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <Typography color="inverse">On a dark surface</Typography>
          <Typography variant="captionRegular" color="inverseSecondary">
            inverseSecondary
          </Typography>
        </div>
      </div>
      <div style={row}>
        <Label>onBrand</Label>
        <div
          style={{
            padding: 'var(--space-12) var(--space-16)',
            background: 'var(--brand-default)',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <Typography variant="labelButton" color="onBrand">
            On the brand color
          </Typography>
        </div>
      </div>
    </Section>

    <Section title="Typography — alignment">
      {(['start', 'center', 'end'] as const).map(align => (
        <Typography key={align} align={align} variant="captionRegular" color="secondary">
          align = "{align}"
        </Typography>
      ))}
    </Section>

    <Section title="Typography — line clamp">
      <ClampDemo />
    </Section>

    <Section title="Typography — custom element">
      <div style={row}>
        <Label>as="label"</Label>
        <Typography as="label" htmlFor="typography-name" variant="captionSemibold">
          Display name
        </Typography>
        <input id="typography-name" defaultValue="Ali" />
      </div>
      <div style={row}>
        <Label>as="a"</Label>
        <Typography as="a" href="#typography" color="brand" variant="bodyMedium">
          Learn how MeetDrop keeps files private
        </Typography>
      </div>
      <div style={row}>
        <Label>as="h2"</Label>
        <Typography as="h2" variant="heading16">
          Heading 16 rendered as an h2
        </Typography>
      </div>
    </Section>
  </>
);
