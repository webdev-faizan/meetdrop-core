/**
 * GlassPopover examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useRef, useState, type CSSProperties } from 'react';
import {
  ChevronDown,
  Copy,
  ExternalLink,
  Info,
  LayoutGrid,
  LogOut,
  MoreHorizontal,
  PanelLeft,
  QrCode,
  Settings,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  ExampleSection as Section,
  ExampleValue,
  exampleRow as row,
} from '../ExampleSection.example';
import { GlassButton } from '../GlassButton/GlassButton';
import { GlassIconButton } from '../GlassIconButton/GlassIconButton';
import { GlassInput } from '../GlassInput/GlassInput';
import { GlassPopover } from './GlassPopover';
import { MenuItem, MenuSeparator } from './MenuItem';
import type { GlassPopoverAlign, GlassPopoverSide } from './GlassPopover.types';

const sides: GlassPopoverSide[] = ['top', 'right', 'bottom', 'left'];
const aligns: GlassPopoverAlign[] = ['start', 'center', 'end'];

const panelText: CSSProperties = { margin: 0, font: 'var(--type-small)', color: 'var(--text-secondary)' };
const panelTitle: CSSProperties = { margin: 0, font: 'var(--type-heading-16)' };
const panelBody: CSSProperties = { display: 'grid', gap: 'var(--space-12)', padding: 'var(--space-16)' };

/** Action menu: icons, descriptions, separator, disabled and destructive items. */
const ActionMenuDemo = () => {
  const [last, setLast] = useState('—');

  return (
    <div style={row}>
      <GlassPopover
        label="Session actions"
        role="menu"
        trigger={
          <GlassButton variant="glass" endIcon={<ChevronDown />}>
            Session
          </GlassButton>
        }
      >
        <MenuItem startIcon={<Copy />} onSelect={() => setLast('Copy invite link')}>
          Copy invite link
        </MenuItem>
        <MenuItem startIcon={<QrCode />} description="Scan to join from a phone" onSelect={() => setLast('Show QR code')}>
          Show QR code
        </MenuItem>
        <MenuItem startIcon={<UserPlus />} disabled>
          Invite by email
        </MenuItem>
        <MenuItem startIcon={<ExternalLink />} href="https://example.com" target="_blank">
          Open help (link)
        </MenuItem>
        <MenuSeparator />
        <MenuItem startIcon={<LogOut />} destructive onSelect={() => setLast('Leave session')}>
          Leave session
        </MenuItem>
      </GlassPopover>
      <ExampleValue>last selected = {last}</ExampleValue>
    </div>
  );
};

/** Choice menu: `selected` turns items into radio items; `keepOpen` keeps the menu open. */
const LayoutMenuDemo = () => {
  const [layout, setLayout] = useState('auto');
  const options = [
    { value: 'auto', label: 'Auto', icon: <LayoutGrid /> },
    { value: 'sidebar', label: 'Sidebar', icon: <PanelLeft /> },
    { value: 'speaker', label: 'Speaker', icon: <Users /> },
  ];

  return (
    <div style={row}>
      <GlassPopover
        label="Layout"
        role="menu"
        trigger={
          <GlassIconButton label="Change layout">
            <LayoutGrid />
          </GlassIconButton>
        }
      >
        {options.map(option => (
          <MenuItem
            key={option.value}
            startIcon={option.icon}
            selected={layout === option.value}
            keepOpen
            onSelect={() => setLayout(option.value)}
          >
            {option.label}
          </MenuItem>
        ))}
      </GlassPopover>
      <ExampleValue>layout = "{layout}" (menu stays open)</ExampleValue>
    </div>
  );
};

/** Dialog popover with a form; children as a function gets `close`. */
const RenameDialogDemo = () => {
  const [name, setName] = useState('Team sync');

  return (
    <div style={row}>
      <GlassPopover
        label="Rename session"
        width={300}
        trigger={
          <GlassButton variant="outline" startIcon={<Settings />}>
            Rename
          </GlassButton>
        }
      >
        {({ close }) => (
          <form
            style={panelBody}
            onSubmit={event => {
              event.preventDefault();
              const value = new FormData(event.currentTarget).get('name');
              if (typeof value === 'string' && value.trim()) setName(value.trim());
              close();
            }}
          >
            <h3 style={panelTitle}>Rename session</h3>
            <GlassInput name="name" label="Session name" defaultValue={name} size="medium" />
            <div style={{ ...row, justifyContent: 'flex-end' }}>
              <GlassButton variant="text" size="small" onClick={close}>
                Cancel
              </GlassButton>
              <GlassButton type="submit" size="small">
                Save
              </GlassButton>
            </div>
          </form>
        )}
      </GlassPopover>
      <ExampleValue>name = "{name}"</ExampleValue>
    </div>
  );
};

/** Confirm before a destructive action. */
const ConfirmDeleteDemo = () => (
  <GlassPopover
    label="Delete file?"
    side="top"
    width={260}
    trigger={
      <GlassIconButton label="Delete file" variant="destructive">
        <Trash2 />
      </GlassIconButton>
    }
  >
    {({ close }) => (
      <div style={panelBody}>
        <h3 style={panelTitle}>Delete file?</h3>
        <p style={panelText}>It will be removed for everyone in this session.</p>
        <div style={{ ...row, justifyContent: 'flex-end' }}>
          <GlassButton variant="text" size="small" onClick={close}>
            Cancel
          </GlassButton>
          <GlassButton variant="destructive" size="small" onClick={close}>
            Delete
          </GlassButton>
        </div>
      </div>
    )}
  </GlassPopover>
);

/** Controlled: parent owns `open` and sees the close reason. */
const ControlledDemo = () => {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('—');

  return (
    <div style={row}>
      <GlassPopover
        label="Controlled popover"
        open={open}
        onOpenChange={(next, why) => {
          setOpen(next);
          setReason(why);
        }}
        trigger={<GlassButton variant="glass">Toggle</GlassButton>}
      >
        <div style={panelBody}>
          <p style={panelText}>Close me with Escape, a click outside, or the button.</p>
        </div>
      </GlassPopover>
      <GlassButton variant="text" size="small" onClick={() => setOpen(true)}>
        Open from outside
      </GlassButton>
      <ExampleValue>
        open = {String(open)} · last reason = {reason}
      </ExampleValue>
    </div>
  );
};

/** anchorRef: no trigger, the popover attaches to any element. */
const AnchorDemo = () => {
  const anchorRef = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <div style={row}>
      <span
        ref={anchorRef}
        style={{
          padding: 'var(--space-8) var(--space-12)',
          borderRadius: 'var(--radius-md)',
          border: '1px dashed var(--border-strong)',
          font: 'var(--type-small)',
        }}
      >
        Anchor element
      </span>
      <GlassButton variant="text" size="small" onClick={() => setOpen(value => !value)}>
        {open ? 'Hide' : 'Show'} popover on anchor
      </GlassButton>
      <GlassPopover label="Anchored" anchorRef={anchorRef} open={open} onOpenChange={setOpen} side="right">
        <div style={panelBody}>
          <p style={panelText}>Positioned next to the dashed element.</p>
        </div>
      </GlassPopover>
    </div>
  );
};

export const GlassPopoverExample = () => (
  <>
    <Section title="GlassPopover — menu">
      <ActionMenuDemo />
      <LayoutMenuDemo />
      <p style={panelText}>Keyboard: focus a trigger, press ↓ to open, ↑ ↓ to move, Enter to pick, Esc to close.</p>
    </Section>

    <Section title="GlassPopover — dialog">
      <RenameDialogDemo />
      <div style={row}>
        <ConfirmDeleteDemo />
        <span style={panelText}>Confirm before deleting</span>
      </div>
    </Section>

    <Section title="GlassPopover — open on hover">
      <div style={row}>
        <GlassPopover
          label="Participant"
          openOn="hover"
          trigger={
            <GlassButton variant="text" startIcon={<Users />}>
              Hover me
            </GlassButton>
          }
        >
          <div style={panelBody}>
            <h3 style={panelTitle}>Faizan</h3>
            <p style={panelText}>Host · joined 5 min ago</p>
          </div>
        </GlassPopover>
        <GlassPopover
          label="About encryption"
          openOn="hover"
          side="right"
          width={240}
          trigger={
            <GlassIconButton label="About encryption" variant="text" size="small" tooltip={false}>
              <Info />
            </GlassIconButton>
          }
        >
          <div style={panelBody}>
            <p style={panelText}>Files go straight between devices and are encrypted end to end.</p>
          </div>
        </GlassPopover>
      </div>
    </Section>

    <Section title="GlassPopover — side & align">
      {sides.map(side => (
        <div key={side} style={row}>
          {aligns.map(align => (
            <GlassPopover
              key={align}
              label={`${side} ${align}`}
              side={side}
              align={align}
              trigger={
                <GlassButton variant="glass" size="small">
                  {side} / {align}
                </GlassButton>
              }
            >
              <div style={panelBody}>
                <p style={panelText}>
                  side="{side}" align="{align}"
                </p>
              </div>
            </GlassPopover>
          ))}
        </div>
      ))}
    </Section>

    <Section title="GlassPopover — sizing">
      <div style={row}>
        <GlassPopover
          label="Match width"
          role="menu"
          matchWidth
          trigger={
            <GlassButton variant="outline" endIcon={<ChevronDown />} style={{ width: 240 }}>
              matchWidth
            </GlassButton>
          }
        >
          <MenuItem>Same width as the trigger</MenuItem>
          <MenuItem>Good for dropdowns</MenuItem>
        </GlassPopover>
        <GlassPopover
          label="Long list"
          role="menu"
          maxHeight={200}
          trigger={
            <GlassIconButton label="Long list (maxHeight 200)">
              <MoreHorizontal />
            </GlassIconButton>
          }
        >
          {Array.from({ length: 15 }, (_, index) => (
            <MenuItem key={index}>Item {index + 1}</MenuItem>
          ))}
        </GlassPopover>
        <GlassPopover label="Disabled" disabled trigger={<GlassButton disabled>Disabled</GlassButton>}>
          <div style={panelBody}>Never shown</div>
        </GlassPopover>
      </div>
    </Section>

    <Section title="GlassPopover — controlled & anchorRef">
      <ControlledDemo />
      <AnchorDemo />
    </Section>
  </>
);
