/**
 * Form control examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState, type FormEvent } from 'react';
import { ExampleSection as Section, ExampleValue } from '../ExampleSection.example';
import { Glass } from '../Glass/Glass';
import { GlassButton } from '../GlassButton/GlassButton';
import { Checkbox } from './Checkbox/Checkbox';
import { CheckboxExample } from './Checkbox/Checkbox.example';
import { GlassSlider } from './GlassSlider/GlassSlider';
import { GlassSliderExample } from './GlassSlider/GlassSlider.example';
import { GlassSwitch } from './GlassSwitch/GlassSwitch';
import { GlassSwitchExample } from './GlassSwitch/GlassSwitch.example';
import { RadioGroup } from './RadioButton/RadioGroup';
import { RadioButtonExample } from './RadioButton/RadioButton.example';

/** All controls together in a real <form>, read with FormData on submit. */
const SessionSettingsForm = () => {
  const [submitted, setSubmitted] = useState<Record<string, string>>({});

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>);
  };

  return (
    <Glass variant="strong" radius="2xl" padding={24} style={{ maxWidth: 480 }}>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 'var(--space-16)' }}>
        <h3 style={{ margin: 0, font: 'var(--type-heading-16)' }}>Session settings</h3>
        <RadioGroup
          name="access"
          label="Who can join"
          defaultValue="link"
          options={[
            { value: 'link', label: 'Anyone with the link' },
            { value: 'approve', label: 'Ask to join' },
          ]}
        />
        <GlassSlider name="limit" label="Participants" min={2} max={20} defaultValue={8} showValue />
        <GlassSwitch name="camera" label="Camera on join" controlSide="end" defaultChecked />
        <GlassSwitch name="encryption" label="End-to-end encryption" controlSide="end" defaultChecked />
        <Checkbox name="keepFiles" label="Keep shared files after session" />
        <GlassButton type="submit" fullWidth>
          Save settings
        </GlassButton>
        {Object.keys(submitted).length > 0 && (
          <ExampleValue>submitted = {JSON.stringify(submitted)}</ExampleValue>
        )}
      </form>
    </Glass>
  );
};

export const FormExample = () => (
  <>
    <CheckboxExample />
    <GlassSwitchExample />
    <RadioButtonExample />
    <GlassSliderExample />
    <Section title="Form — all controls in a real form">
      <SessionSettingsForm />
    </Section>
  </>
);
