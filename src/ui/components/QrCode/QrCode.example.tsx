/**
 * QrCode examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState } from 'react';
import {
  ExampleLabel as Label,
  ExampleSection as Section,
  ExampleValue,
  exampleRow as row,
} from '../ExampleSection.example';
import { GlassInput } from '../GlassInput/GlassInput';
import { Logo } from '../Logo/Logo';
import { QrCode } from './QrCode';

const inviteLink = 'https://meetdrop.app/s/K7Q2XM';

/** Type anything; the QR code updates as you type. */
const LiveDemo = () => {
  const [text, setText] = useState(inviteLink);

  return (
    <div style={{ display: 'grid', gap: 'var(--space-12)', maxWidth: 320 }}>
      <GlassInput label="Text or link" value={text} onValueChange={setText} clearable />
      {text ? (
        <QrCode value={text} label={`QR code for ${text}`} size={180} logo={<Logo size={28} />} />
      ) : (
        <ExampleValue>Type something to make a code</ExampleValue>
      )}
      <ExampleValue>{text.length} characters</ExampleValue>
    </div>
  );
};

export const QrCodeExample = () => (
  <>
    <Section title="QrCode — session invite">
      <div style={row}>
        <QrCode value={inviteLink} label="Scan to join the session" />
        <QrCode value={inviteLink} label="Scan to join (with logo)" logo={<Logo size={32} />} />
      </div>
      <ExampleValue>value = "{inviteLink}"</ExampleValue>
    </Section>

    <Section title="QrCode — sizes">
      <div style={{ ...row, alignItems: 'end' }}>
        {[96, 140, 196, 240].map(size => (
          <div key={size} style={{ display: 'grid', gap: 'var(--space-8)', justifyItems: 'center' }}>
            <QrCode value={inviteLink} size={size} label={`Invite QR, ${size}px`} />
            <Label>size={size}</Label>
          </div>
        ))}
      </div>
    </Section>

    <Section title="QrCode — live from text">
      <LiveDemo />
    </Section>
  </>
);
