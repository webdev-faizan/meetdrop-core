/**
 * GlassDialog, GlassAlert, DialogIcon and useConfirm examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState, type FormEvent } from 'react';
import { LogOut, Send, ShieldCheck, Trash2, UserPlus, WifiOff } from 'lucide-react';
import {
  ExampleLabel as Label,
  ExampleSection as Section,
  ExampleValue,
  exampleRow as row,
} from '../ExampleSection.example';
import { GlassButton } from '../GlassButton/GlassButton';
import { GlassInput } from '../GlassInput/GlassInput';
import { ConfirmProvider, useConfirm } from './ConfirmProvider';
import { DialogIcon } from './DialogIcon';
import { GlassAlert } from './GlassAlert';
import { GlassDialog } from './GlassDialog';
import type { GlassDialogReason, GlassDialogSize, GlassDialogStatus } from './GlassDialog.types';

const sizes: GlassDialogSize[] = ['small', 'medium', 'large'];
const statuses: GlassDialogStatus[] = ['default', 'success', 'warning', 'error', 'loading'];

const text = { margin: 0, font: 'var(--type-body-regular)', color: 'var(--text-secondary)' };

/** Opens a dialog of a given size and position and shows how it was closed. */
const SizeDemo = ({ size, position }: { size: GlassDialogSize; position: 'sheet' | 'center' }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <GlassButton variant="glass" size="small" onClick={() => setOpen(true)}>
        {size}
      </GlassButton>
      <GlassDialog
        open={open}
        onOpenChange={setOpen}
        title={`${size} ${position} dialog`}
        size={size}
        position={position}
        footer={
          <GlassButton fullWidth onClick={() => setOpen(false)}>
            Done
          </GlassButton>
        }
      >
        <p style={text}>
          size="{size}" position="{position}". Close with the X, Escape, or a click outside.
        </p>
      </GlassDialog>
    </>
  );
};

/** Shows the reason passed to onOpenChange. */
const ReasonDemo = () => {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<GlassDialogReason | '—'>('—');

  return (
    <div style={row}>
      <GlassButton variant="outline" onClick={() => setOpen(true)}>
        Open and close it any way
      </GlassButton>
      <ExampleValue>last close reason = {reason}</ExampleValue>
      <GlassDialog
        open={open}
        onOpenChange={(next, why) => {
          setOpen(next);
          setReason(why);
        }}
        title="Session details"
        icon={<DialogIcon />}
        heading="Team sync"
        description="Try the X button, Escape, a click outside, or the buttons below."
        footer={
          <>
            <GlassButton
              variant="outline"
              onClick={() => {
                setOpen(false);
                setReason('cancel');
              }}
            >
              Cancel
            </GlassButton>
            <GlassButton
              onClick={() => {
                setOpen(false);
                setReason('confirm');
              }}
            >
              Confirm
            </GlassButton>
          </>
        }
      />
    </div>
  );
};

/** Form inside a dialog; busy locks it while "sending". */
const InviteFormDemo = () => {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState('—');

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get('email') ?? '');
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setOpen(false);
      setSent(email || '(empty)');
    }, 1200);
  };

  return (
    <div style={row}>
      <GlassButton startIcon={<UserPlus />} onClick={() => setOpen(true)}>
        Invite someone
      </GlassButton>
      <ExampleValue>invite sent to = {sent}</ExampleValue>
      <GlassDialog open={open} onOpenChange={setOpen} title="Invite to session" busy={busy}>
        <form id="invite-form" onSubmit={onSubmit} style={{ display: 'grid', gap: 'var(--space-16)' }}>
          <GlassInput name="email" type="email" label="Email" placeholder="friend@example.com" data-autofocus />
          <GlassInput name="note" variant="textarea" label="Message (optional)" rows={2} />
          <GlassButton type="submit" fullWidth startIcon={<Send />} loading={busy}>
            Send invite
          </GlassButton>
        </form>
      </GlassDialog>
    </div>
  );
};

/** Dialog without the header bar: title moves into the body under the icon. */
const NoHeaderDemo = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <GlassButton variant="glass" onClick={() => setOpen(true)}>
        No header
      </GlassButton>
      <GlassDialog
        open={open}
        onOpenChange={setOpen}
        title="You're end-to-end encrypted"
        showHeader={false}
        position="center"
        size="small"
        icon={
          <DialogIcon>
            <ShieldCheck />
          </DialogIcon>
        }
        description="Files and messages go straight between devices."
        footer={
          <GlassButton fullWidth onClick={() => setOpen(false)}>
            Got it
          </GlassButton>
        }
      />
    </>
  );
};

/** GlassAlert in each status. */
const AlertStatusDemo = ({ status }: { status: GlassDialogStatus }) => {
  const [open, setOpen] = useState(false);
  const content: Record<GlassDialogStatus, { title: string; description: string }> = {
    default: { title: 'Start recording?', description: 'Everyone in the call will be notified.' },
    success: { title: 'File received', description: 'design-v2.fig was saved to Downloads.' },
    warning: { title: 'Weak connection', description: 'Video quality was lowered to keep the call going.' },
    error: { title: 'Connection lost', description: "We couldn't reach the other device. Try again." },
    loading: { title: 'Reconnecting…', description: 'Hold on, this usually takes a few seconds.' },
  };

  return (
    <>
      <GlassButton variant="glass" size="small" onClick={() => setOpen(true)}>
        {status}
      </GlassButton>
      <GlassAlert
        open={open}
        onOpenChange={setOpen}
        status={status}
        {...content[status]}
        hideCancel={status !== 'default'}
        closeOnEscape
        closeOnOutside={status === 'loading'}
      />
    </>
  );
};

/** Destructive alert with an async confirm: the button spins until the promise settles. */
const DeleteAlertDemo = () => {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('—');

  return (
    <div style={row}>
      <GlassButton variant="destructive" startIcon={<Trash2 />} onClick={() => setOpen(true)}>
        Delete file
      </GlassButton>
      <ExampleValue>result = {result}</ExampleValue>
      <GlassAlert
        open={open}
        onOpenChange={(next, reason) => {
          setOpen(next);
          setResult(reason);
        }}
        title="Delete design-v2.fig?"
        description="It will be removed for everyone in this session."
        icon={<Trash2 />}
        destructive
        confirmText="Delete"
        confirmIcon={<Trash2 />}
        onConfirm={() => new Promise(resolve => setTimeout(resolve, 1200))}
      />
    </div>
  );
};

/** useConfirm: await a yes/no answer from anywhere inside ConfirmProvider. */
const UseConfirmButtons = () => {
  const confirm = useConfirm();
  const [answer, setAnswer] = useState('—');

  const leave = async () => {
    const ok = await confirm({
      title: 'Leave the call?',
      description: 'You can rejoin with the same link.',
      confirmText: 'Leave',
      confirmIcon: <LogOut />,
      destructive: true,
    });
    setAnswer(ok ? 'left the call' : 'stayed');
  };

  const retry = async () => {
    const ok = await confirm({
      title: 'Connection lost',
      description: 'Try to reconnect to the session?',
      status: 'error',
      icon: <WifiOff />,
      confirmText: 'Reconnect',
    });
    setAnswer(ok ? 'reconnecting' : 'gave up');
  };

  return (
    <div style={row}>
      <GlassButton variant="outline" startIcon={<LogOut />} onClick={leave}>
        Leave call
      </GlassButton>
      <GlassButton variant="outline" startIcon={<WifiOff />} onClick={retry}>
        Simulate disconnect
      </GlassButton>
      <ExampleValue>await confirm() → {answer}</ExampleValue>
    </div>
  );
};

export const GlassDialogExample = () => (
  <>
    <Section title="GlassDialog — sizes & position">
      {(['sheet', 'center'] as const).map(position => (
        <div key={position} style={row}>
          <Label>{position}</Label>
          {sizes.map(size => (
            <SizeDemo key={size} size={size} position={position} />
          ))}
        </div>
      ))}
    </Section>

    <Section title="GlassDialog — close reasons, forms, no header">
      <ReasonDemo />
      <InviteFormDemo />
      <div style={row}>
        <NoHeaderDemo />
      </div>
    </Section>

    <Section title="GlassAlert — statuses">
      <div style={row}>
        {statuses.map(status => (
          <AlertStatusDemo key={status} status={status} />
        ))}
      </div>
      <DeleteAlertDemo />
    </Section>

    <Section title="DialogIcon">
      <div style={row}>
        {(['brand', ...statuses.filter(status => status !== 'default')] as const).map(status => (
          <div key={status} style={{ display: 'grid', justifyItems: 'center', gap: 'var(--space-8)' }}>
            <DialogIcon status={status} />
            <Label>{status}</Label>
          </div>
        ))}
        <div style={{ display: 'grid', justifyItems: 'center', gap: 'var(--space-8)' }}>
          <DialogIcon>
            <ShieldCheck />
          </DialogIcon>
          <Label>custom icon</Label>
        </div>
      </div>
    </Section>

    <Section title="useConfirm — promise-based confirm">
      <ConfirmProvider>
        <UseConfirmButtons />
      </ConfirmProvider>
    </Section>
  </>
);
