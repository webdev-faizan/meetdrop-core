/**
 * GlassSwitch examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState } from 'react';
import { ExampleSection as Section, ExampleValue, exampleGrid } from '../../ExampleSection.example';
import { GlassSwitch } from './GlassSwitch';

/** Switch that waits for a "server" before flipping. */
const AsyncSwitchDemo = () => {
  const [on, setOn] = useState(false);
  const [saving, setSaving] = useState(false);

  const toggle = (next: boolean) => {
    setSaving(true);
    setTimeout(() => {
      setOn(next);
      setSaving(false);
    }, 1000);
  };

  return (
    <div style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <GlassSwitch
        card
        controlSide="end"
        label="Sync across devices"
        description="Saves for 1 second, then flips"
        checked={on}
        loading={saving}
        onCheckedChange={toggle}
      />
      <ExampleValue>checked = {String(on)}</ExampleValue>
    </div>
  );
};

export const GlassSwitchExample = () => (
  <>
    <Section title="GlassSwitch — basics">
      <div style={exampleGrid}>
        <GlassSwitch label="Off" />
        <GlassSwitch label="On" defaultChecked />
        <GlassSwitch label="Small" size="small" defaultChecked />
        <GlassSwitch label="Loading" loading />
        <GlassSwitch label="Disabled" disabled />
        <GlassSwitch label="Disabled on" disabled defaultChecked />
        <GlassSwitch aria-label="Switch without label" />
        <GlassSwitch label="Control on the end" controlSide="end" defaultChecked />
      </div>
    </Section>

    <Section title="GlassSwitch — description, error, card">
      <div style={exampleGrid}>
        <GlassSwitch label="Camera on join" description="Start with your camera turned on" />
        <GlassSwitch label="End-to-end encryption" error="Can't be turned off in this session" defaultChecked />
        <GlassSwitch card controlSide="end" label="Noise reduction" description="Filters background sound" defaultChecked />
        <AsyncSwitchDemo />
      </div>
    </Section>
  </>
);
