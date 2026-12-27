/**
 * Tooltip examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState, type CSSProperties } from 'react';
import { Copy, Info, Lock, MessageSquare, Mic, Settings } from 'lucide-react';
import {
  ExampleLabel as Label,
  ExampleSection as Section,
  ExampleValue,
  exampleRow as row,
} from '../ExampleSection.example';
import { GlassButton } from '../GlassButton/GlassButton';
import { GlassIconButton } from '../GlassIconButton/GlassIconButton';
import { Tooltip } from './Tooltip';
import type { TooltipAlign, TooltipSide } from './Tooltip.types';

const sides: TooltipSide[] = ['top', 'right', 'bottom', 'left'];
const aligns: TooltipAlign[] = ['start', 'center', 'end'];

const hint: CSSProperties = { margin: 0, font: 'var(--type-small)', color: 'var(--text-secondary)' };

/** Copy button whose tooltip text changes after clicking. */
const CopyDemo = () => {
  const [copied, setCopied] = useState(false);

  return (
    <Tooltip content={copied ? 'Copied!' : 'Copy invite link'} onOpenChange={open => !open && setCopied(false)}>
      <GlassButton variant="glass" startIcon={<Copy />} onClick={() => setCopied(true)}>
        Copy link
      </GlassButton>
    </Tooltip>
  );
};

/** Controlled: parent decides when it shows. */
const ControlledDemo = () => {
  const [open, setOpen] = useState(false);

  return (
    <div style={row}>
      <Tooltip content="I'm controlled by the button next to me" open={open} onOpenChange={setOpen} arrow>
        <GlassButton variant="outline">Target</GlassButton>
      </Tooltip>
      <GlassButton variant="text" size="small" onClick={() => setOpen(value => !value)}>
        {open ? 'Hide' : 'Show'} tooltip
      </GlassButton>
      <ExampleValue>open = {String(open)}</ExampleValue>
    </div>
  );
};

export const TooltipExample = () => (
  <>
    <Section title="Tooltip — basics">
      <p style={hint}>Hover, focus with Tab, or long-press on touch.</p>
      <div style={row}>
        <Tooltip content="Simple tooltip">
          <GlassButton variant="glass">Hover me</GlassButton>
        </Tooltip>
        <Tooltip content="With an arrow" arrow>
          <GlassButton variant="glass">Arrow</GlassButton>
        </Tooltip>
        <Tooltip content="Shows instantly" openDelay={0}>
          <GlassButton variant="glass">No delay</GlassButton>
        </Tooltip>
        <Tooltip content="Never shows" disabled>
          <GlassButton variant="glass">Disabled tooltip</GlassButton>
        </Tooltip>
        <CopyDemo />
      </div>
    </Section>

    <Section title="Tooltip — side & align">
      {sides.map(side => (
        <div key={side} style={row}>
          <Label>{side}</Label>
          {aligns.map(align => (
            <Tooltip key={align} content={`side="${side}" align="${align}"`} side={side} align={align} arrow>
              <GlassButton variant="glass" size="small">
                {align}
              </GlassButton>
            </Tooltip>
          ))}
        </div>
      ))}
    </Section>

    <Section title="Tooltip — rich content & width">
      <div style={row}>
        <Tooltip
          arrow
          maxWidth={260}
          content={
            <span style={{ display: 'grid', gap: 'var(--space-4)' }}>
              <strong>End-to-end encrypted</strong>
              <span>Files go straight between devices. Nobody else, not even MeetDrop, can read them.</span>
            </span>
          }
        >
          <GlassButton variant="outline" startIcon={<Lock />}>
            Encrypted
          </GlassButton>
        </Tooltip>
        <Tooltip content="This is a long tooltip that wraps because maxWidth is only 160 pixels." maxWidth={160}>
          <GlassButton variant="outline">Narrow (160)</GlassButton>
        </Tooltip>
        <Tooltip content="Move your mouse onto me — I stay open" hoverable>
          <GlassButton variant="outline">Hoverable</GlassButton>
        </Tooltip>
        <Tooltip content="Closes as soon as you leave the button" hoverable={false}>
          <GlassButton variant="outline">Not hoverable</GlassButton>
        </Tooltip>
      </div>
    </Section>

    <Section title="Tooltip — triggers">
      <div style={row}>
        <Tooltip content="Hover only (not on focus)" openOnFocus={false}>
          <GlassButton variant="text">Hover only</GlassButton>
        </Tooltip>
        <Tooltip content="Focus only (Tab to me)" openOnHover={false}>
          <GlassButton variant="text">Focus only</GlassButton>
        </Tooltip>
        <Tooltip content="Not on touch devices" openOnTouch={false}>
          <GlassButton variant="text">No touch</GlassButton>
        </Tooltip>
        <Tooltip content="Help is on the way" side="right">
          <span tabIndex={0} style={{ display: 'inline-flex', color: 'var(--text-secondary)' }} aria-label="Help">
            <Info size={18} aria-hidden />
          </span>
        </Tooltip>
      </div>
    </Section>

    <Section title="Tooltip — as label for icon buttons">
      <p style={hint}>
        With <code>asLabel</code> the tooltip text becomes the button's accessible name, instead of an extra description.
      </p>
      <div style={row}>
        <Tooltip content="Mute microphone" asLabel>
          <GlassIconButton label="Mute microphone" tooltip={false}>
            <Mic />
          </GlassIconButton>
        </Tooltip>
        <Tooltip content="Open chat" asLabel side="bottom">
          <GlassIconButton label="Open chat" tooltip={false}>
            <MessageSquare />
          </GlassIconButton>
        </Tooltip>
        <Tooltip content="Settings" asLabel side="right">
          <GlassIconButton label="Settings" tooltip={false} variant="outline">
            <Settings />
          </GlassIconButton>
        </Tooltip>
      </div>
    </Section>

    <Section title="Tooltip — controlled">
      <ControlledDemo />
    </Section>
  </>
);
