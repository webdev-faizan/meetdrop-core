/**
 * SegmentedControl examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState } from 'react';
import { File, Grid2x2, Image, LayoutList, MessageSquare, Phone, Video } from 'lucide-react';
import {
  ExampleLabel as Label,
  ExampleSection as Section,
  ExampleValue,
  exampleRow as row,
} from '../ExampleSection.example';
import { SegmentedControl } from './SegmentedControl';
import type { SegmentedOption } from './SegmentedControl';

const tabs: SegmentedOption[] = [
  { value: 'files', label: 'Files' },
  { value: 'chat', label: 'Chat' },
  { value: 'call', label: 'Call' },
];

const withIcons: SegmentedOption[] = [
  { value: 'files', label: 'Files', icon: <File size={16} /> },
  { value: 'chat', label: 'Chat', icon: <MessageSquare size={16} /> },
  { value: 'call', label: 'Call', icon: <Phone size={16} /> },
];

const iconOnly: SegmentedOption[] = [
  { value: 'grid', label: '', icon: <Grid2x2 size={16} />, 'aria-label': 'Grid view' },
  { value: 'list', label: '', icon: <LayoutList size={16} />, 'aria-label': 'List view' },
];

/** Controlled: switches what is shown underneath. */
const ControlledDemo = () => {
  const [type, setType] = useState('all');

  return (
    <div style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <SegmentedControl
        label="Show shared"
        value={type}
        onValueChange={setType}
        options={[
          { value: 'all', label: 'All' },
          { value: 'images', label: 'Images', icon: <Image size={16} /> },
          { value: 'videos', label: 'Videos', icon: <Video size={16} /> },
          { value: 'docs', label: 'Docs', icon: <File size={16} /> },
        ]}
      />
      <ExampleValue>value = "{type}"</ExampleValue>
    </div>
  );
};

export const SegmentedControlExample = () => (
  <>
    <Section title="SegmentedControl — sizes">
      <div style={row}>
        <Label>medium</Label>
        <SegmentedControl aria-label="Session view" options={tabs} />
      </div>
      <div style={row}>
        <Label>small</Label>
        <SegmentedControl aria-label="Session view (small)" size="small" options={tabs} />
      </div>
    </Section>

    <Section title="SegmentedControl — icons & labels">
      <div style={row}>
        <Label>with icons</Label>
        <SegmentedControl aria-label="Session view with icons" options={withIcons} defaultValue="chat" />
      </div>
      <div style={row}>
        <Label>icon only</Label>
        <SegmentedControl aria-label="File layout" size="small" options={iconOnly} />
      </div>
      <SegmentedControl label="With visible label" options={tabs} defaultValue="call" />
    </Section>

    <Section title="SegmentedControl — states">
      <div style={row}>
        <Label>option off</Label>
        <SegmentedControl
          aria-label="Call type"
          options={[
            { value: 'audio', label: 'Audio' },
            { value: 'video', label: 'Video' },
            { value: 'screen', label: 'Screen', disabled: true },
          ]}
        />
      </div>
      <div style={row}>
        <Label>disabled</Label>
        <SegmentedControl aria-label="Disabled control" options={tabs} defaultValue="chat" disabled />
      </div>
    </Section>

    <Section title="SegmentedControl — controlled">
      <ControlledDemo />
    </Section>
  </>
);
