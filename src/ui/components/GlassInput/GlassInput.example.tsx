/**
 * GlassInput examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useEffect, useState } from 'react';
import { AtSign, Lock, Monitor, PanelLeft, Search, Trash2, User } from 'lucide-react';
import {
  ExampleSection,
  ExampleValue,
  exampleGrid,
} from '../ExampleSection.example';
import { GlassInput } from './GlassInput';
import type { GlassInputOption, GlassInputSize } from './GlassInput.types';

const sizes: GlassInputSize[] = ['large', 'medium', 'small'];

const layoutOptions: GlassInputOption[] = [
  { value: 'auto', label: 'Auto', description: 'Pick the best layout', startIcon: <Monitor /> },
  { value: 'sidebar', label: 'Sidebar', description: 'Chat beside the call', startIcon: <PanelLeft /> },
  { value: 'tiled', label: 'Tiled', description: 'Not available yet', disabled: true },
  { value: 'leave', label: 'Leave session', startIcon: <Trash2 />, destructive: true },
];

const countries: GlassInputOption[] = [
  'Australia',
  'Brazil',
  'Canada',
  'France',
  'Germany',
  'India',
  'Japan',
  'Pakistan',
  'Spain',
  'United Kingdom',
  'United States',
].map(name => ({ value: name.toLowerCase().replace(/\s+/g, '-'), label: name }));

/** Controlled text input: the parent owns the value. */
const ControlledDemo = () => {
  const [name, setName] = useState('');

  return (
    <div style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <GlassInput
        label="Display name (controlled)"
        placeholder="Type something"
        value={name}
        onValueChange={setName}
        clearable
      />
      <ExampleValue>value = "{name}"</ExampleValue>
    </div>
  );
};

/** Live validation: error appears once the value looks wrong. */
const EmailValidationDemo = () => {
  const [email, setEmail] = useState('');
  const invalid = email.length > 0 && !/^\S+@\S+\.\S+$/.test(email);

  return (
    <GlassInput
      type="email"
      label="Email"
      placeholder="you@example.com"
      startIcon={<AtSign />}
      value={email}
      onValueChange={setEmail}
      error={invalid ? 'Enter a valid email address' : undefined}
      helperText="We'll only use this for session invites"
    />
  );
};

/** Multi-select: value is always an array. */
const MultiSelectDemo = () => {
  const [value, setValue] = useState<string[]>(['auto']);

  return (
    <div style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <GlassInput
        variant="select"
        multiple
        label="Layouts (multiple)"
        options={layoutOptions.filter(option => !option.destructive)}
        value={value}
        onValueChange={setValue}
      />
      <ExampleValue>value = {JSON.stringify(value)}</ExampleValue>
    </div>
  );
};

/** Server-side search: filtering is turned off and results load after a delay. */
const AsyncAutocompleteDemo = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GlassInputOption[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    setLoading(true);
    const timer = setTimeout(() => {
      setResults(countries.filter(c => c.label.toLowerCase().includes(query.toLowerCase())));
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <GlassInput
      variant="autocomplete"
      label="Country (async search)"
      placeholder="Start typing…"
      options={results}
      filterOptions={false}
      onSearch={setQuery}
      loading={loading}
      loadingText="Searching…"
      emptyText={query ? 'No countries found' : 'Type to search'}
    />
  );
};

export const GlassInputExample = () => (
  <>
    <ExampleSection title="GlassInput — sizes">
      <div style={exampleGrid}>
        {sizes.map(size => (
          <GlassInput key={size} size={size} label={size} placeholder={`${size} input`} />
        ))}
      </div>
    </ExampleSection>

    <ExampleSection title="GlassInput — types & icons">
      <div style={exampleGrid}>
        <GlassInput label="Name" placeholder="Your name" startIcon={<User />} />
        <GlassInput type="email" label="Email" placeholder="you@example.com" startIcon={<AtSign />} />
        <GlassInput type="password" label="Password" placeholder="••••••••" startIcon={<Lock />} />
        <GlassInput type="search" placeholder="Search files" aria-label="Search files" startIcon={<Search />} clearable />
        <GlassInput type="number" label="Max participants" defaultValue="8" />
        <GlassInput type="url" label="Website" placeholder="https://" />
      </div>
    </ExampleSection>

    <ExampleSection title="GlassInput — features">
      <div style={exampleGrid}>
        <ControlledDemo />
        <GlassInput label="Session name" maxLength={30} showCount defaultValue="Team sync" />
        <GlassInput label="Clearable" defaultValue="Clear me" clearable />
        <GlassInput label="Required" placeholder="Must be filled" required />
      </div>
    </ExampleSection>

    <ExampleSection title="GlassInput — states">
      <div style={exampleGrid}>
        <GlassInput label="With helper text" helperText="Visible to everyone in the session" />
        <GlassInput label="Error" defaultValue="not-an-email" error="Enter a valid email address" />
        <EmailValidationDemo />
        <GlassInput label="Loading" defaultValue="Checking…" loading />
        <GlassInput label="Disabled" defaultValue="Can't edit" disabled />
        <GlassInput label="Read only" defaultValue="Session ID: 4F9-2KD" readOnly />
      </div>
    </ExampleSection>

    <ExampleSection title="GlassInput — textarea">
      <div style={exampleGrid}>
        <GlassInput variant="textarea" label="Message" placeholder="Write a message…" rows={3} />
        <GlassInput
          variant="textarea"
          label="Grows up to 4 rows"
          placeholder="Keep typing — it grows, then scrolls"
          rows={2}
          maxRows={4}
          maxLength={280}
          showCount
        />
      </div>
    </ExampleSection>

    <ExampleSection title="GlassInput — select">
      <div style={exampleGrid}>
        <GlassInput variant="select" label="Layout" placeholder="Choose a layout" options={layoutOptions} />
        <GlassInput variant="select" label="With default" options={layoutOptions} defaultValue="sidebar" />
        <MultiSelectDemo />
        <GlassInput variant="select" label="Disabled" options={layoutOptions} defaultValue="auto" disabled />
      </div>
    </ExampleSection>

    <ExampleSection title="GlassInput — autocomplete">
      <div style={exampleGrid}>
        <GlassInput
          variant="autocomplete"
          label="Country"
          placeholder="Search countries"
          options={countries}
          clearable
        />
        <GlassInput
          variant="autocomplete"
          multiple
          label="Countries (multiple)"
          placeholder="Add countries"
          options={countries}
        />
        <AsyncAutocompleteDemo />
      </div>
    </ExampleSection>
  </>
);
