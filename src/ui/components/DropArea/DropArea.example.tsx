/**
 * DropArea examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState } from 'react';
import { FileUp, ImageUp } from 'lucide-react';
import { formatBytes } from '../../../core';
import {
  ExampleSection as Section,
  ExampleValue,
  exampleGrid,
} from '../ExampleSection.example';
import { DropArea } from './DropArea';
import type { RejectedFile } from './fileRules';

const reasonText: Record<RejectedFile['reason'], string> = {
  type: 'file type not allowed',
  size: 'file is too big',
  folder: 'folders can’t be sent',
  count: 'only one file allowed',
};

/** Shows what was accepted and why the rest was rejected. */
const RulesDemo = () => {
  const [accepted, setAccepted] = useState<File[]>([]);
  const [rejected, setRejected] = useState<RejectedFile[]>([]);

  return (
    <div style={{ display: 'grid', gap: 'var(--space-12)' }}>
      <DropArea
        title="Drop photos or PDFs"
        description="Images or .pdf, up to 5 MB each"
        accept="image/*,.pdf"
        maxSize={5 * 1024 * 1024}
        media={<ImageUp size={32} aria-hidden />}
        onFiles={files => {
          setAccepted(files);
          setRejected([]);
        }}
        onReject={setRejected}
      />
      <ExampleValue>
        accepted ={' '}
        {accepted.length
          ? accepted.map(file => `${file.name} (${formatBytes(file.size)})`).join(', ')
          : '—'}
      </ExampleValue>
      <ExampleValue>
        rejected ={' '}
        {rejected.length
          ? rejected.map(file => `${file.name}: ${reasonText[file.reason]}`).join(', ')
          : '—'}
      </ExampleValue>
    </div>
  );
};

/** multiple={false}: extra files are rejected with reason "count". */
const SingleFileDemo = () => {
  const [result, setResult] = useState('—');

  return (
    <div style={{ display: 'grid', gap: 'var(--space-12)' }}>
      <DropArea
        compact
        multiple={false}
        title="Set a session cover"
        buttonText="Choose one file"
        onFiles={files => setResult(`added ${files[0].name}`)}
        onReject={files => setResult(`rejected ${files.map(file => file.name).join(', ')}`)}
      />
      <ExampleValue>{result}</ExampleValue>
    </div>
  );
};

export const DropAreaExample = () => (
  <>
    <Section title="DropArea — default">
      <DropArea
        description="Files go straight to everyone in the session"
        media={<FileUp size={32} aria-hidden />}
        onFiles={() => undefined}
      />
    </Section>

    <Section title="DropArea — rules (accept, maxSize) & rejected files">
      <RulesDemo />
    </Section>

    <Section title="DropArea — compact, single file, no rings, disabled">
      <div style={exampleGrid}>
        <SingleFileDemo />
        <DropArea
          compact
          title="Custom texts"
          dropTitle="Release to share"
          buttonText="Browse"
          media={<FileUp size={24} aria-hidden />}
          showRings={false}
          onFiles={() => undefined}
        />
        <DropArea
          compact
          disabled
          title="Waiting for the host"
          description="Sharing is turned off"
          onFiles={() => undefined}
        />
      </div>
    </Section>
  </>
);
