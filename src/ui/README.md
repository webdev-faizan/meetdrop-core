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
import { GlassButton } from '@meetdrop/react-ui';

export const Example = () => (
  <GlassButton variant="glass" size="md" onClick={() => console.log('clicked')}>
    Send file
  </GlassButton>
);
```

Styles and design tokens (plain CSS variables such as `--brand-default` and `--glass-medium`) are bundled and injected automatically — no separate CSS import is needed.

### Theme

```ts
import { initTheme, setTheme, useTheme } from '@meetdrop/react-ui';

initTheme();          // once at startup: applies saved or system theme
setTheme('dark');     // 'light' | 'dark' | 'system'

const { theme, resolvedTheme, setTheme } = useTheme(); // inside components
```

## Components

### GlassButton

| Prop        | Type                                              | Default     |
| ----------- | ------------------------------------------------- | ----------- |
| `variant`   | `'primary' \| 'glass' \| 'ghost' \| 'danger'`     | `'primary'` |
| `size`      | `'sm' \| 'md' \| 'lg'`                            | `'md'`      |
| `fullWidth` | `boolean`                                         | `false`     |
| `loading`   | `boolean` — shows a spinner and disables          | `false`     |
| `startIcon` | `ReactNode`                                       | —           |
| `endIcon`   | `ReactNode`                                       | —           |
| `ref`       | `Ref<HTMLButtonElement>`                          | —           |

All native `<button>` attributes are also supported.

### ThemeSwitcher

Glass segmented control for light / dark / device theme. Saves the choice automatically.

```tsx
<ThemeSwitcher />                  // light, dark, system
<ThemeSwitcher showSystem={false} /> // light, dark only
```

### Wallpaper

Full-page MeetDrop background. Switches to the dark wallpaper with the theme and uses phone or desktop artwork by screen width.

```tsx
<Wallpaper>…page content…</Wallpaper>
<Wallpaper variant="soft">…</Wallpaper>   // 'default' | 'soft'
```

## Hooks

| Hook                         | Description                                      |
| ---------------------------- | ------------------------------------------------ |
| `useMediaQuery(query)`       | Live `boolean` for a CSS media query             |
| `useFocusTrap(ref, active?)` | Keeps Tab focus inside an element (sheets, etc.) |
| `useTheme()`                 | Current theme and setter                         |
