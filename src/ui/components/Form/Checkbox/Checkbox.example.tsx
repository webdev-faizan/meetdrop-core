/**
 * Checkbox examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState } from 'react';
import { ExampleSection as Section, exampleGrid } from '../../ExampleSection.example';
import { Checkbox } from './Checkbox';

const fileTypes = ['Images', 'Videos', 'Documents'];

/** "Select all" parent: indeterminate when only some children are checked. */
const SelectAllDemo = () => {
  const [selected, setSelected] = useState<string[]>(['Images']);
  const all = selected.length === fileTypes.length;
  const some = selected.length > 0 && !all;

  return (
    <div style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <Checkbox
        label="All file types"
        checked={all}
        indeterminate={some}
        onCheckedChange={checked => setSelected(checked ? fileTypes : [])}
      />
      <div style={{ display: 'grid', gap: 'var(--space-8)', paddingInlineStart: 'var(--space-24)' }}>
        {fileTypes.map(type => (
          <Checkbox
            key={type}
            label={type}
            size="small"
            checked={selected.includes(type)}
            onCheckedChange={checked =>
              setSelected(current => (checked ? [...current, type] : current.filter(t => t !== type)))
            }
          />
        ))}
      </div>
    </div>
  );
};

export const CheckboxExample = () => (
  <>
    <Section title="Checkbox — basics">
      <div style={exampleGrid}>
        <Checkbox label="Unchecked" />
        <Checkbox label="Checked" defaultChecked />
        <Checkbox label="Indeterminate" indeterminate />
        <Checkbox label="Small" size="small" defaultChecked />
        <Checkbox label="Disabled" disabled />
        <Checkbox label="Disabled checked" disabled defaultChecked />
        <Checkbox aria-label="No visible label" defaultChecked />
        <Checkbox label="Control on the end" controlSide="end" defaultChecked />
      </div>
    </Section>

    <Section title="Checkbox — description, error, card">
      <div style={exampleGrid}>
        <Checkbox label="Auto-accept files" description="From people already in this session" />
        <Checkbox label="I agree to the terms" error="You must accept to continue" required />
        <Checkbox card label="Keep files after session" description="Saved on this device only" defaultChecked />
        <Checkbox card controlSide="end" label="Notify me" description="When someone joins" />
      </div>
    </Section>

    <Section title="Checkbox — select all (indeterminate)">
      <SelectAllDemo />
    </Section>
  </>
);
