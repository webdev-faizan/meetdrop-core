/**
 * Logo examples — rendered on the /dev/ui preview page.
 * Not exported from the library; for development and documentation only.
 */
import {
  ExampleLabel as Label,
  ExampleSection as Section,
  exampleRow as row,
} from '../ExampleSection.example';
import { Logo } from './Logo';

const sizes = [20, 28, 34, 48, 64, 96];

export const LogoExample = () => (
  <>
    <Section title="Logo — mark sizes">
      <div style={{ ...row, alignItems: 'end' }}>
        {sizes.map(size => (
          <div key={size} style={{ display: 'grid', gap: 'var(--space-8)', justifyItems: 'center' }}>
            <Logo size={size} />
            <Label>size={size}</Label>
          </div>
        ))}
      </div>
    </Section>

    <Section title="Logo — with name">
      <div style={{ display: 'grid', gap: 'var(--space-16)' }}>
        <div style={row}>
          <Label>default</Label>
          <Logo showName />
        </div>
        <div style={row}>
          <Label>size 48</Label>
          <Logo showName size={48} />
        </div>
        <div style={row}>
          <Label>custom title</Label>
          <Logo showName title="MeetDrop Beta" />
        </div>
        <div style={row}>
          <Label>accessible name</Label>
          <Logo title="MeetDrop home" />
        </div>
      </div>
    </Section>
  </>
);
