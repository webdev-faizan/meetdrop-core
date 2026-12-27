/**
 * ProgressBar examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import {
  ExampleLabel as Label,
  ExampleSection as Section,
  ExampleValue,
  exampleRow as row,
} from '../ExampleSection.example';
import { GlassButton } from '../GlassButton/GlassButton';
import { formatBytes } from '../../../core';
import { ProgressBar } from './ProgressBar';

const TOTAL_BYTES = 48 * 1024 * 1024;

const line: CSSProperties = { ...row, flexWrap: 'nowrap' };
const bar: CSSProperties = { flex: 1 };

/** Simulated file transfer 0 → 100 %. */
const TransferDemo = () => {
  const [percent, setPercent] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(() => {
    if (!running) return;
    timer.current = setInterval(() => {
      setPercent(value => {
        const next = Math.min(value + 4, 100);
        if (next === 100) setRunning(false);
        return next;
      });
    }, 150);
    return () => clearInterval(timer.current);
  }, [running]);

  const sent = (TOTAL_BYTES * percent) / 100;
  const valueText = `${formatBytes(sent)} of ${formatBytes(TOTAL_BYTES)}`;

  return (
    <div style={{ display: 'grid', gap: 'var(--space-12)' }}>
      <ProgressBar label="Sending design-v2.fig" value={percent} valueText={valueText} />
      <div style={row}>
        <GlassButton
          size="small"
          variant="glass"
          startIcon={running ? <Pause /> : <Play />}
          disabled={percent === 100}
          onClick={() => setRunning(value => !value)}
        >
          {running ? 'Pause' : percent === 0 ? 'Send' : 'Resume'}
        </GlassButton>
        <GlassButton
          size="small"
          variant="text"
          startIcon={<RotateCcw />}
          onClick={() => {
            setRunning(false);
            setPercent(0);
          }}
        >
          Reset
        </GlassButton>
        <ExampleValue>
          {percent}% · {valueText}
          {percent === 100 ? ' · done' : ''}
        </ExampleValue>
      </div>
    </div>
  );
};

export const ProgressBarExample = () => (
  <>
    <Section title="ProgressBar — values">
      {[0, 25, 60, 100].map(value => (
        <div key={value} style={line}>
          <Label>{value}%</Label>
          <div style={bar}>
            <ProgressBar label={`Upload ${value}%`} value={value} />
          </div>
        </div>
      ))}
      <div style={line}>
        <Label>max = 8</Label>
        <div style={bar}>
          <ProgressBar label="Participants joined" value={5} max={8} valueText="5 of 8 joined" />
        </div>
      </div>
    </Section>

    <Section title="ProgressBar — tones & indeterminate">
      <div style={line}>
        <Label>brand</Label>
        <div style={bar}>
          <ProgressBar label="Receiving photos.zip" value={45} />
        </div>
      </div>
      <div style={line}>
        <Label>warning</Label>
        <div style={bar}>
          <ProgressBar label="Storage almost full" tone="warning" value={88} valueText="88% of device storage used" />
        </div>
      </div>
      <div style={line}>
        <Label>error</Label>
        <div style={bar}>
          <ProgressBar label="Transfer failed" tone="error" value={37} valueText="Stopped at 37%" />
        </div>
      </div>
      <div style={line}>
        <Label>indeterminate</Label>
        <div style={bar}>
          <ProgressBar label="Connecting to peer" />
        </div>
      </div>
    </Section>

    <Section title="ProgressBar — live file transfer">
      <TransferDemo />
    </Section>
  </>
);
