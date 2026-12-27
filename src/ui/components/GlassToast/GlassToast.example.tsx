/**
 * GlassToast, Toaster and the `toast` API examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useRef, useState } from 'react';
import { Download, FileCheck, Upload } from 'lucide-react';
import {
  ExampleLabel as Label,
  ExampleSection as Section,
  ExampleValue,
  exampleGrid,
  exampleRow as row,
} from '../ExampleSection.example';
import { GlassButton } from '../GlassButton/GlassButton';
import { GlassToast } from './GlassToast';
import { Toaster } from './Toaster';
import { toast } from './toastStore';
import type { ToastPosition, ToastTone } from './GlassToast.types';

const positions: ToastPosition[] = ['top-left', 'top', 'top-right', 'bottom-left', 'bottom', 'bottom-right'];
const tones: ToastTone[] = ['success', 'error', 'warning', 'info', 'loading'];

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/** Upload with live progress, updated in place by id. */
const ProgressDemo = () => {
  const running = useRef(false);

  const start = async () => {
    if (running.current) return;
    running.current = true;
    const id = toast.loading('Sending design-v2.fig', { progress: 0, message: '0 of 24.1 MB' });
    for (let percent = 10; percent <= 100; percent += 10) {
      await wait(250);
      toast.update(id, { progress: percent, message: `${((24.1 * percent) / 100).toFixed(1)} of 24.1 MB` });
    }
    toast.update(id, { tone: 'success', title: 'File sent', message: 'design-v2.fig', progress: undefined, duration: 4000 });
    running.current = false;
  };

  return (
    <GlassButton variant="glass" startIcon={<Upload />} onClick={start}>
      Upload with progress
    </GlassButton>
  );
};

export const GlassToastExample = () => {
  const [position, setPosition] = useState<ToastPosition>('bottom');
  const [lastAction, setLastAction] = useState('—');

  return (
    <>
      {/* One Toaster for the whole preview; its position is controlled below. */}
      <Toaster position={position} limit={4} />

      <Section title="toast — tones">
        <div style={row}>
          <GlassButton variant="glass" size="small" onClick={() => toast.success('File received', { message: 'meeting-notes.pdf · 1.2 MB' })}>
            success
          </GlassButton>
          <GlassButton variant="glass" size="small" onClick={() => toast.error('Connection lost', { message: 'Trying to reconnect…' })}>
            error
          </GlassButton>
          <GlassButton variant="glass" size="small" onClick={() => toast.warning('Weak connection', { message: 'Video quality lowered' })}>
            warning
          </GlassButton>
          <GlassButton variant="glass" size="small" onClick={() => toast.info('Faizan joined the session')}>
            info
          </GlassButton>
          <GlassButton
            variant="glass"
            size="small"
            onClick={() => toast.loading('Reconnecting…', { message: 'Stays until dismissed' })}
          >
            loading
          </GlassButton>
        </div>
      </Section>

      <Section title="toast — actions, duration, custom icon">
        <div style={row}>
          <GlassButton
            variant="outline"
            size="small"
            onClick={() =>
              toast.info('Invite sent', {
                message: 'to sara@example.com',
                action: { label: 'Undo', onAction: () => setLastAction('Undo invite') },
              })
            }
          >
            With action
          </GlassButton>
          <GlassButton
            variant="outline"
            size="small"
            onClick={() =>
              toast.error('Upload failed', {
                action: {
                  label: 'Retry',
                  keepOpen: true,
                  onAction: async () => {
                    await wait(800);
                    setLastAction('Retry (failed again)');
                    throw new Error('still offline');
                  },
                },
              })
            }
          >
            Action that fails (stays open)
          </GlassButton>
          <GlassButton variant="outline" size="small" onClick={() => toast.success('Quick one', { duration: 1500 })}>
            1.5 s
          </GlassButton>
          <GlassButton
            variant="outline"
            size="small"
            onClick={() => toast.warning('Recording is on', { duration: Infinity, message: 'Close it yourself' })}
          >
            Persistent
          </GlassButton>
          <GlassButton
            variant="outline"
            size="small"
            onClick={() => toast.info('Not closable', { closable: false, duration: 3000 })}
          >
            No close button
          </GlassButton>
          <GlassButton
            variant="outline"
            size="small"
            onClick={() => toast.success('Saved to Downloads', { icon: <Download /> })}
          >
            Custom icon
          </GlassButton>
        </div>
        <ExampleValue>last action = {lastAction}</ExampleValue>
      </Section>

      <Section title="toast — promise, progress, dismiss">
        <div style={row}>
          <GlassButton
            variant="glass"
            size="small"
            onClick={() =>
              toast
                .promise(wait(1500).then(() => 'design-v2.fig'), {
                  loading: 'Receiving file…',
                  success: name => ({ title: 'File received', message: name }),
                  error: 'Transfer failed',
                })
                .catch(() => undefined)
            }
          >
            Promise (succeeds)
          </GlassButton>
          <GlassButton
            variant="glass"
            size="small"
            onClick={() =>
              toast
                .promise(wait(1500).then(() => Promise.reject(new Error('peer left'))), {
                  loading: 'Receiving file…',
                  success: 'File received',
                  error: reason => ({ title: 'Transfer failed', message: (reason as Error).message }),
                })
                .catch(() => undefined)
            }
          >
            Promise (fails)
          </GlassButton>
          <ProgressDemo />
          <GlassButton
            variant="glass"
            size="small"
            onClick={() => toast.info('Only one of me', { id: 'single', message: `Updated ${new Date().toLocaleTimeString()}` })}
          >
            Same id (replaces)
          </GlassButton>
          <GlassButton variant="text" size="small" onClick={() => toast.dismiss()}>
            Dismiss all
          </GlassButton>
        </div>
      </Section>

      <Section title="Toaster — position">
        <div style={row}>
          {positions.map(value => (
            <GlassButton
              key={value}
              variant="glass"
              size="small"
              selected={position === value}
              onClick={() => {
                setPosition(value);
                toast.info(`Toasts now appear ${value}`);
              }}
            >
              {value}
            </GlassButton>
          ))}
        </div>
      </Section>

      <Section title="GlassToast — static (rendered inline)">
        <div style={exampleGrid}>
          {tones.map(tone => (
            <div key={tone} style={{ display: 'grid', gap: 'var(--space-8)' }}>
              <Label>{tone}</Label>
              <GlassToast tone={tone} title={`${tone} toast`} message="Rendered directly, no Toaster" closable={false} />
            </div>
          ))}
          <div style={{ display: 'grid', gap: 'var(--space-8)' }}>
            <Label>progress</Label>
            <GlassToast tone="info" icon={<FileCheck />} title="Receiving files" message="3 of 5" progress={60} closable={false} />
          </div>
        </div>
      </Section>
    </>
  );
};
