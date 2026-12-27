/**
 * EmptyState examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import { useState } from 'react';
import { FileX, Inbox, MessageSquare, Plus, SearchX, Upload, Users, WifiOff } from 'lucide-react';
import { ExampleSection as Section, ExampleValue, exampleGrid } from '../ExampleSection.example';
import { Glass } from '../Glass/Glass';
import { GlassButton } from '../GlassButton/GlassButton';
import { EmptyState } from './EmptyState';

/** Search with no results: the empty state appears when nothing matches. */
const SearchDemo = () => {
  const [query, setQuery] = useState('budget.xlsx');
  const files = ['design-v2.fig', 'meeting-notes.pdf', 'demo.mp4'];
  const results = files.filter(file => file.includes(query.toLowerCase()));

  return (
    <Glass variant="strong" radius="2xl" padding={24} style={{ display: 'grid', gap: 'var(--space-12)' }}>
      <input
        aria-label="Search files"
        value={query}
        onChange={event => setQuery(event.target.value)}
        placeholder="Search files"
        style={{ font: 'var(--type-body-regular)', padding: 'var(--space-8) var(--space-12)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}
      />
      {results.length > 0 ? (
        results.map(file => (
          <span key={file} style={{ font: 'var(--type-body-medium)' }}>
            {file}
          </span>
        ))
      ) : (
        <EmptyState
          icon={<SearchX />}
          title="No files found"
          description={`Nothing matches "${query}".`}
          headingLevel="h3"
          actions={
            <GlassButton variant="text" size="small" onClick={() => setQuery('')}>
              Clear search
            </GlassButton>
          }
        />
      )}
      <ExampleValue>results = {results.length}</ExampleValue>
    </Glass>
  );
};

export const EmptyStateExample = () => (
  <>
    <Section title="EmptyState — variants">
      <div style={exampleGrid}>
        <Glass variant="strong" radius="2xl" padding={24}>
          <EmptyState
            icon={<Inbox />}
            title="No sessions yet"
            description="Start a session to share files, chat and call."
            headingLevel="h3"
            actions={<GlassButton startIcon={<Plus />}>Create session</GlassButton>}
          />
        </Glass>
        <Glass variant="strong" radius="2xl" padding={24}>
          <EmptyState
            icon={<Upload />}
            title="No files shared"
            description="Drop files here or pick them from your device."
            headingLevel="h3"
            actions={
              <>
                <GlassButton variant="glass" size="medium">
                  Choose files
                </GlassButton>
                <GlassButton variant="text" size="medium">
                  Learn more
                </GlassButton>
              </>
            }
          />
        </Glass>
        <Glass variant="strong" radius="2xl" padding={24}>
          <EmptyState icon={<MessageSquare />} title="No messages" description="Say hi to start the chat." headingLevel="h3" />
        </Glass>
        <Glass variant="strong" radius="2xl" padding={24}>
          <EmptyState icon={<Users />} title="You're the only one here" headingLevel="h3" />
        </Glass>
        <Glass variant="strong" radius="2xl" padding={24}>
          <EmptyState title="Title only, no icon" headingLevel="h3" />
        </Glass>
        <Glass variant="strong" radius="2xl" padding={24}>
          <EmptyState
            icon={<WifiOff />}
            title="You're offline"
            description="Nearby devices will appear when you're back on Wi-Fi."
            headingLevel="h3"
            actions={<GlassButton variant="outline">Try again</GlassButton>}
          />
        </Glass>
        <Glass variant="strong" radius="2xl" padding={24}>
          <EmptyState icon={<FileX />} title="File expired" description="The sender's session has ended." headingLevel="h3" />
        </Glass>
      </div>
    </Section>

    <Section title="EmptyState — no search results">
      <SearchDemo />
    </Section>
  </>
);
