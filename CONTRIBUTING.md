# Contributing to Muse Player

Thanks for taking a look. This is a pnpm workspace with five published packages, a demo app and a docs site; the same conventions apply everywhere.

## Setup

- Node.js ≥ 20.19 (the demo and CI run on 26)
- pnpm ≥ 12 (`packageManager` is pinned in the root `package.json`)

```bash
pnpm install
pnpm dev     # demo app + package watchers
pnpm build   # all packages and apps
pnpm lint    # eslint across root and every workspace
```

There is no test suite yet. The gate for any change is `pnpm lint` + `pnpm build`, plus a manual pass on the demo (`pnpm dev` → the sample bundle loads → highlighting, auto-scroll and seeking behave).

## Where changes belong

| Change | Package / path |
|---|---|
| Hooks, `ScoreRenderer`, bundle types, id canonicalization | `packages/core/src/` |
| `PlaybackControls` and other UI | `packages/component/src/` |
| Verovio rendering, MIDI/timemap generation | `packages/server/src/` |
| `muse-render` flags and output layout | `packages/cli/src/cli.ts` |
| Sample manifest and audio | `packages/instruments/` |
| End-to-end wiring example | `apps/demo/src/app.tsx` |
| Docs (English **and** Chinese) | `website/docs/{en,zh}/` |

Docs pages exist in both `en/` and `zh/`: when you add or change a page under one locale, update the other and both `_meta.json` files.

## Conventions

- ESM only, double quotes, semicolons; `lsp`/`eslint --fix` over hand-sorting (manifest and tsconfig keys follow `jsonc/sort-keys`).
- Files are kebab-case; components PascalCase; component prop interfaces end in `Properties`, ref props in `Reference`.
- Hook state follows the existing split: one `useState` per field, stale-prone values in `useRef` synced by effects, callbacks wrapped in `useCallback`, Tone.js objects disposed in effect cleanups.
- Keep the id canonicalization helpers (`@muse-player/core/ids`) on any code path that touches timemap or element ids — raw Verovio ids break highlighting on scores with repeats.
- All eight manifests share one version. Version bumps happen in release commits, not in feature PRs.

## Pull requests

- One concern per PR; describe the user-visible effect and how you verified it.
- Commit subjects follow the existing history: `feat:`, `fix:`, `chore(release):`, `style(website):`, `docs:`.
- A pre-commit hook (husky + lint-staged) lints staged `*.{ts,tsx,js,css}` files.
- If a change needs a docs page or a README table update, include it in the same PR.

## Releases

Publishing is automated: a GitHub Release publishes `master` HEAD to npm via `.github/workflows/release.yml`. Follow [RELEASE.md](RELEASE.md) step by step; never run `pnpm publish` from a machine.
