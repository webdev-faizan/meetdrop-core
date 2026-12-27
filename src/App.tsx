import { memo } from 'react';
import { Button } from '@meetdrop/react-ui';

const variants = ['primary', 'secondary', 'ghost', 'danger'] as const;
const sizes = ['sm', 'md', 'lg'] as const;

export const App = memo(() => {
  return (
    <div style={{ padding: 32, display: 'grid', gap: 24 }}>
      <h1 style={{ margin: 0, fontSize: 20 }}>Button</h1>

      {variants.map(variant => (
        <div key={variant} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          {sizes.map(size => (
            <Button key={size} variant={variant} size={size}>
              {variant} {size}
            </Button>
          ))}
          <Button variant={variant} loading>
            Loading
          </Button>
          <Button variant={variant} disabled>
            Disabled
          </Button>
        </div>
      ))}
    </div>
  );
});
