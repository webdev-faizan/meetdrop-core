/**
 * GlassSlider examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState } from 'react';
import { Sun, SunDim, Volume1, Volume2 } from 'lucide-react';
import { ExampleSection as Section, ExampleValue, exampleGrid } from '../../ExampleSection.example';
import { GlassSlider } from './GlassSlider';

const formatMb = (value: number) => (value >= 1024 ? `${value / 1024} GB` : `${value} MB`);

/** onValueChange fires while dragging; onValueCommit fires on release. */
const CommitDemo = () => {
  const [live, setLive] = useState(50);
  const [committed, setCommitted] = useState(50);

  return (
    <div style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <GlassSlider
        label="Volume"
        value={live}
        onValueChange={setLive}
        onValueCommit={setCommitted}
        startIcon={<Volume1 />}
        endIcon={<Volume2 />}
        showValue
        formatValue={value => `${value}%`}
      />
      <ExampleValue>
        while dragging = {live} · after release = {committed}
      </ExampleValue>
    </div>
  );
};

export const GlassSliderExample = () => (
  <>
    <Section title="GlassSlider — basics">
      <div style={exampleGrid}>
        <GlassSlider label="Default" defaultValue={40} />
        <GlassSlider label="Show value" defaultValue={65} showValue />
        <GlassSlider label="Show limits" defaultValue={30} showLimits />
        <GlassSlider label="Disabled" defaultValue={50} disabled />
        <GlassSlider aria-label="Slider without label" defaultValue={20} />
        <GlassSlider label="With helper text" helperText="Drag or use arrow keys" defaultValue={50} />
      </div>
    </Section>

    <Section title="GlassSlider — formatting, steps, icons, card">
      <div style={exampleGrid}>
        <GlassSlider
          label="Max file size"
          min={256}
          max={4096}
          step={256}
          defaultValue={1024}
          showValue
          showLimits
          formatValue={formatMb}
        />
        <GlassSlider
          label="Brightness"
          defaultValue={70}
          startIcon={<SunDim />}
          endIcon={<Sun />}
        />
        <GlassSlider
          card
          label="Participants limit"
          helperText="Steps of 2"
          min={2}
          max={20}
          step={2}
          defaultValue={8}
          showValue
          showLimits
        />
        <CommitDemo />
      </div>
    </Section>
  </>
);
