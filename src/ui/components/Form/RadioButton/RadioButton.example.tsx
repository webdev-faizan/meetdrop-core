/**
 * RadioButton / RadioGroup examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState } from 'react';
import { ExampleSection as Section, ExampleValue, exampleGrid } from '../../ExampleSection.example';
import { RadioButton } from './RadioButton';
import { RadioGroup } from './RadioGroup';
import type { RadioOption } from './RadioButton.types';

const qualityOptions: RadioOption[] = [
  { value: 'auto', label: 'Auto', description: 'Adjusts to your connection' },
  { value: 'high', label: 'High (1080p)', description: 'Uses more data' },
  { value: 'low', label: 'Data saver (360p)' },
  { value: '4k', label: '4K', description: 'Coming soon', disabled: true },
];

const ControlledDemo = () => {
  const [quality, setQuality] = useState('auto');

  return (
    <div style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <RadioGroup
        label="Video quality (controlled)"
        options={qualityOptions}
        value={quality}
        onValueChange={setQuality}
      />
      <ExampleValue>value = "{quality}"</ExampleValue>
    </div>
  );
};

export const RadioButtonExample = () => (
  <>
    <Section title="RadioGroup — with options">
      <div style={exampleGrid}>
        <ControlledDemo />
        <RadioGroup
          label="Horizontal, small"
          orientation="horizontal"
          size="small"
          defaultValue="mic"
          options={[
            { value: 'mic', label: 'Mic' },
            { value: 'camera', label: 'Camera' },
            { value: 'both', label: 'Both' },
          ]}
        />
      </div>
    </Section>

    <Section title="RadioGroup — cards">
      <RadioGroup
        label="Who can join"
        card
        controlSide="end"
        defaultValue="link"
        options={[
          { value: 'link', label: 'Anyone with the link', description: 'Easiest for quick sharing' },
          { value: 'approve', label: 'Ask to join', description: 'You approve each person' },
          { value: 'nearby', label: 'Nearby only', description: 'Same Wi-Fi or local network' },
        ]}
      />
    </Section>

    <Section title="RadioGroup — states">
      <div style={exampleGrid}>
        <RadioGroup
          label="Helper text"
          helperText="You can change this later"
          defaultValue="a"
          options={[
            { value: 'a', label: 'Option A' },
            { value: 'b', label: 'Option B' },
          ]}
        />
        <RadioGroup
          label="Error"
          error="Pick one to continue"
          required
          options={[
            { value: 'a', label: 'Option A' },
            { value: 'b', label: 'Option B' },
          ]}
        />
        <RadioGroup
          label="Disabled group"
          disabled
          defaultValue="a"
          options={[
            { value: 'a', label: 'Option A' },
            { value: 'b', label: 'Option B' },
          ]}
        />
      </div>
    </Section>

    <Section title="RadioGroup — custom children">
      <RadioGroup label="Theme" defaultValue="system">
        <RadioButton value="light" label="Light" />
        <RadioButton value="dark" label="Dark" />
        <RadioButton value="system" label="System" description="Follows your device" />
      </RadioGroup>
    </Section>
  </>
);
