# @meetdrop/react-ui

React component library for MeetDrop.

## Installation

```bash
npm install @meetdrop/react-ui
# or
yarn add @meetdrop/react-ui
```

`@meetdrop/core` is installed automatically as a dependency.

**Peer dependencies:** `react` and `react-dom` version 19 or higher must be installed in your app.

## Usage

```tsx
import { Button } from '@meetdrop/react-ui';

export const Example = () => (
  <Button variant="primary" size="md" onClick={() => console.log('clicked')}>
    Send file
  </Button>
);
```

Styles are bundled with the components and injected automatically — no separate CSS import is needed.

## Components

### Button

| Prop        | Type                                              | Default     |
| ----------- | ------------------------------------------------- | ----------- |
| `variant`   | `'primary' \| 'secondary' \| 'ghost' \| 'danger'` | `'primary'` |
| `size`      | `'sm' \| 'md' \| 'lg'`                            | `'md'`      |
| `fullWidth` | `boolean`                                         | `false`     |
| `loading`   | `boolean` — shows a spinner and disables          | `false`     |
| `startIcon` | `ReactNode`                                       | —           |
| `endIcon`   | `ReactNode`                                       | —           |
| `ref`       | `Ref<HTMLButtonElement>`                          | —           |

All native `<button>` attributes are also supported.
