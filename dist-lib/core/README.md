# @meetdrop/core

Framework-agnostic utility functions for MeetDrop. No React required — works in any JavaScript or TypeScript project.

## Installation

```bash
npm install @meetdrop/core
# or
yarn add @meetdrop/core
```

If you use `@meetdrop/react-ui`, this package is already installed with it.

## Usage

```ts
import { cn, formatBytes } from '@meetdrop/core';

formatBytes(1536); // "1.5 KB"
formatBytes(5_242_880); // "5 MB"

cn('btn', isActive && 'btn--active'); // "btn btn--active" or "btn"
```

## API

| Function                       | Description                                         |
| ------------------------------ | --------------------------------------------------- |
| `formatBytes(bytes, decimals?)` | Human-readable file size (`decimals` defaults to 1) |
| `cn(...classNames)`            | Joins class names, skipping falsy values            |
