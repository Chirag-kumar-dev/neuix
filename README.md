# Neuix monorepo

pnpm + Turborepo workspace for Neuix libraries and apps.

## Layout

- `apps/docs` — Vite + React docs site
- `apps/storybook` — Storybook (no MUI/Chakra/shadcn)
- `apps/playground` — Vite + React scratch app
- `packages/core` — primitives (`Button`, etc.) using inline styles + `@neuix/tokens`
- `packages/ai`, `packages/resilience`, `packages/security`, `packages/compliance`, `packages/observability`, `packages/behavioral` — scaffold entrypoints
- `packages/types` — shared TypeScript types
- `packages/tokens` — design tokens (plain values)
- `tooling/tsconfig` — shared `tsconfig` fragments (`base`, `library`, `react-library`, `react-app`)
- `tooling/eslint-config` — shared ESLint flat config (`@neuix/eslint-config`)
- `tooling/vitest-config` — shared Vitest defaults (`@neuix/vitest-config`)

## Scripts

```bash
pnpm install
pnpm dev          # all dev tasks (Vite apps + tsup --watch in packages)
pnpm build
pnpm lint
pnpm test
pnpm type-check
pnpm clean
```

## Conventions

- **TypeScript**: `strict` via `tooling/tsconfig/base.json` for all packages and apps.
- **Build**: each library under `packages/*` uses `tsup` (`tsup.config.ts`) with **ESM `.mjs` + CJS `.js`**, `dts: true`, and `package.json` `exports` with `types` first.
- **React**: `react` and `react-dom` **^19** as `peerDependencies` on all `packages/*` libraries (and matching dev deps for local build/tests). Apps depend on React 19 directly.
- **UI**: no third-party component kits; styling is inline or token-driven only.
