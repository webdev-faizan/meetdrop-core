/**
 * MessageBox examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState } from 'react';
import { Mic, Paperclip, Smile } from 'lucide-react';
import {
  ExampleSection as Section,
  ExampleValue,
  exampleGrid,
} from '../ExampleSection.example';
import { GlassIconButton } from '../GlassIconButton/GlassIconButton';
import { MessageBox } from './MessageBox';

interface ChatMessage {
  id: number;
  from: string;
  text: string;
}

const bubble = (mine: boolean) =>
  ({
    justifySelf: mine ? 'end' : 'start',
    maxWidth: '75%',
    padding: 'var(--space-8) var(--space-12)',
    borderRadius: 'var(--radius-lg)',
    background: mine ? 'var(--brand-tint)' : 'var(--glass-cell)',
    color: mine ? 'var(--brand-text)' : 'var(--text-primary)',
    font: 'var(--type-body-regular)',
    whiteSpace: 'pre-wrap',
    overflowWrap: 'anywhere',
  }) as const;

/** Full chat: messages list + composer with attach/emoji/mic actions. */
const ChatDemo = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, from: 'Sara', text: 'Hi! Joining the session now 👋' },
    { id: 2, from: 'me', text: 'Great, I’ll share the design files.' },
  ]);
  const [sending, setSending] = useState(false);

  const send = (text: string) => {
    setSending(true);
    setTimeout(() => {
      setMessages(list => [...list, { id: Date.now(), from: 'me', text }]);
      setSending(false);
    }, 500);
  };

  return (
    <div style={{ display: 'grid', gap: 'var(--space-12)' }}>
      <div
        style={{
          display: 'grid',
          gap: 'var(--space-8)',
          maxHeight: 240,
          overflowY: 'auto',
          padding: 'var(--space-4)',
        }}
      >
        {messages.map(message => (
          <div key={message.id} style={bubble(message.from === 'me')}>
            {message.text}
          </div>
        ))}
      </div>
      <MessageBox
        placeholder="Message Sara"
        sending={sending}
        onSend={send}
        startActions={
          <GlassIconButton label="Attach file" variant="text" size="small">
            <Paperclip />
          </GlassIconButton>
        }
        actions={
          <>
            <GlassIconButton label="Emoji" variant="text" size="small">
              <Smile />
            </GlassIconButton>
            <GlassIconButton label="Voice message" variant="text" size="small">
              <Mic />
            </GlassIconButton>
          </>
        }
      />
    </div>
  );
};

/** Controlled value: parent sees every keystroke. */
const ControlledDemo = () => {
  const [draft, setDraft] = useState('');
  const [last, setLast] = useState('—');

  return (
    <div style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <MessageBox label="Controlled message" value={draft} onValueChange={setDraft} onSend={setLast} />
      <ExampleValue>
        draft = "{draft}" · last sent = "{last}"
      </ExampleValue>
    </div>
  );
};

/** Enter makes a new line; only the button sends. */
const NoEnterDemo = () => {
  const [last, setLast] = useState('—');

  return (
    <div style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <MessageBox
        label="Multi-line note"
        placeholder="Enter adds a new line, the button sends"
        sendOnEnter={false}
        maxRows={3}
        onSend={setLast}
      />
      <ExampleValue>last sent = {JSON.stringify(last)}</ExampleValue>
    </div>
  );
};

export const MessageBoxExample = () => (
  <>
    <Section title="MessageBox — chat">
      <ChatDemo />
    </Section>

    <Section title="MessageBox — options">
      <div style={exampleGrid}>
        <ControlledDemo />
        <NoEnterDemo />
        <MessageBox label="Short reply" placeholder="Max 40 characters" maxLength={40} onSend={() => {}} />
        <MessageBox label="Ping" placeholder="Empty sends allowed" canSendEmpty sendLabel="Ping" onSend={() => {}} />
      </div>
    </Section>

    <Section title="MessageBox — states">
      <div style={exampleGrid}>
        <MessageBox label="Sending" defaultValue="Uploading the file…" sending onSend={() => {}} />
        <MessageBox label="Disabled" placeholder="Chat is off for this session" disabled onSend={() => {}} />
      </div>
    </Section>
  </>
);
