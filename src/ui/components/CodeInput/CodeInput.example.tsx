/**
 * CodeInput examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState } from 'react';
import {
  ExampleSection as Section,
  ExampleValue,
  exampleGrid,
} from '../ExampleSection.example';
import { GlassButton } from '../GlassButton/GlassButton';
import { CodeInput } from './CodeInput';

const SESSION_CODE = 'K7Q2XM';

/** Join a session: checks the code once all 6 characters are entered. */
const JoinSessionDemo = () => {
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<'idle' | 'ok' | 'wrong'>('idle');

  return (
    <div style={{ display: 'grid', gap: 'var(--space-8)' }}>
      <CodeInput
        label="Session code"
        helperText={status === 'ok' ? 'Joining session…' : `Try ${SESSION_CODE}`}
        error={status === 'wrong' ? 'That code does not match any session' : undefined}
        value={code}
        onValueChange={next => {
          setCode(next);
          setStatus('idle');
        }}
        onComplete={value => setStatus(value === SESSION_CODE ? 'ok' : 'wrong')}
      />
      <ExampleValue>
        value = "{code}" · status = {status}
      </ExampleValue>
      <GlassButton
        variant="text"
        size="small"
        onClick={() => {
          setCode('');
          setStatus('idle');
        }}
      >
        Reset
      </GlassButton>
    </div>
  );
};

export const CodeInputExample = () => (
  <>
    <Section title="CodeInput — types & length">
      <div style={exampleGrid}>
        <CodeInput label="Session code (letters + numbers)" helperText="Paste works too, dashes are removed" />
        <CodeInput label="Verification code" type="numbers" helperText="6 digits sent by SMS" />
        <CodeInput label="PIN" type="numbers" length={4} />
        <CodeInput aria-label="Room code without visible label" length={8} />
      </div>
    </Section>

    <Section title="CodeInput — states">
      <div style={exampleGrid}>
        <CodeInput label="Pre-filled" defaultValue="AB12" />
        <CodeInput label="Required" required />
        <CodeInput label="Error" defaultValue="X9X9X9" error="Code expired, ask for a new invite" />
        <CodeInput label="Disabled" defaultValue="LOCKED" disabled />
      </div>
    </Section>

    <Section title="CodeInput — join a session (controlled)">
      <JoinSessionDemo />
    </Section>
  </>
);
