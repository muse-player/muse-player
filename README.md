# Muse Player

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![@muse-player/core](https://img.shields.io/npm/v/@muse-player/core.svg?label=%40muse-player%2Fcore)](https://www.npmjs.com/package/@muse-player/core)
[![docs](https://img.shields.io/badge/docs-muse--player.pages.dev-8a4324)](https://muse-player.pages.dev)

**Sheet music that plays itself.** Render MXL/MusicXML to static SVG pages and a MIDI track on Node, then play it in React with note highlighting and auto-scroll.

- **Pre-rendered, not parsed.** Verovio runs once in Node; the browser receives pages that are already laid out, plus a timemap. No engraving engine ships to the client.
- **Static bundle.** `manifest.json`, `data.json` and `page-N.svg` — serve them from any host or CDN.
- **Hooks, not a black box.** Loading, transport, highlighting, auto-scroll and audio are separate hooks you can replace.

[Play the demo](https://muse-player.pages.dev/demo) · [Read the docs](https://muse-player.pages.dev/guide/start/introduction)

## Quick start

Render a score (Node 18+):

```bash
npx muse-render score.mxl -o public/score
```

Play it (React 18+):

```bash
pnpm add @muse-player/core
```

```tsx
const { loadResult, svg, midiBase64, timeMap } = useScore();
const { play } = usePlayback(midiBase64, timeMap);
// <ScoreRenderer containerRef={ref} fit="width" svg={svg} />
```

## Packages

| Package | Role |
|---|---|
| [`@muse-player/core`](packages/core) | React hooks + `ScoreRenderer` |
| [`@muse-player/component`](packages/component) | `PlaybackControls` (StyleX) |
| [`@muse-player/server`](packages/server) | `renderScore()` on Node via Verovio WASM |
| [`@muse-player/cli`](packages/cli) | `muse-render` command |
| [`@muse-player/instruments`](packages/instruments) | Piano sample manifest + URLs |

## Architecture

```
score.mxl
   │  @muse-player/server / muse-render (Node, Verovio WASM)
   ▼
manifest.json · data.json · page-N.svg        ← static, cacheable
   │  @muse-player/core (browser, React)
   ▼
useScore → ScoreRenderer → usePlayback (+ usePianoSampler)
             ▲                │
     useNoteHighlight ──── timemap ──── useAutoScroll / useNoteClick
```

**Hard constraint:** the browser cannot parse MXL. Every score must be pre-rendered — at build time, or on demand on your own server.

## Working in this repo

```bash
pnpm install      # install
pnpm dev          # demo app + watchers
pnpm build        # all packages and apps
pnpm lint         # eslint across workspaces
```

`apps/demo` wires the whole stack; the marketing site and docs live in `website/` (Rspress, deployed to Cloudflare Pages).

## Releases

See [RELEASE.md](RELEASE.md). npm publishing runs only through GitHub Actions — never `pnpm publish` from a machine.

## License

[MIT](LICENSE) © Trapar waves
