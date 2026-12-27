### 🚀 Bypassing Husky and Lint Checks During Push

If you want to skip Husky pre-push hooks (like ESLint or Prettier checks),  
you can use either of the following commands:

```bash
# Option 1: Disable Git hooks for this push only
git push --no-verify

# Option 2: Temporarily disable Husky and push
HUSKY=0 git push

---

## 📦 Packages

Everything lives in `src/`. Two folders are also published to npm:

| Import from          | Source folder   | What it is                          | Install                          |
| -------------------- | --------------- | ----------------------------------- | -------------------------------- |
| `@meetdrop/react-ui` | `src/react-ui/` | React components (includes core)    | `npm install @meetdrop/react-ui` |
| `@meetdrop/core`     | `src/core/`     | Utility functions, no React needed  | `npm install @meetdrop/core`     |

Inside this app, always import with `@meetdrop/react-ui` / `@meetdrop/core` — they point
straight at `src/`, so `yarn dev` and `yarn build` need no library build.

### Publishing

`yarn build:lib` builds both into `dist-lib/` with their own `package.json` and README.
Publish `core` first, since `react-ui` depends on it. The version comes from the root `package.json`.

```bash
yarn build:lib
npm publish dist-lib/core
npm publish dist-lib/react-ui
```
