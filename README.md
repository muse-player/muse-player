# Muse Player

<img src=".github/assets/demo-score.png" alt="Muse Player playing the Moonlight Sonata: one rendered SVG page with the sounding notes highlighted" width="100%">

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![npm @muse-player/core](https://img.shields.io/npm/v/@muse-player/core.svg?label=%40muse-player%2Fcore)](https://www.npmjs.com/package/@muse-player/core)
[![npm @muse-player/cli](https://img.shields.io/npm/v/@muse-player/cli.svg?label=%40muse-player%2Fcli)](https://www.npmjs.com/package/@muse-player/cli)
[![node](https://img.shields.io/badge/node-%3E%3D18-3c873a)](packages/server)
[![docs](https://img.shields.io/badge/docs-muse--player.pages.dev-8a4324)](https://muse-player.pages.dev)

**Sheet music that plays itself.** Muse Player renders MusicXML/MXL scores to static SVG pages, a MIDI track and a timemap on Node, then plays them back in React with note highlighting, click-to-seek and auto-scroll — **without shipping an engraving engine to the browser**.

[Live demo](https://muse-player.pages.dev/demo) · [Documentation](https://muse-player.pages.dev/guide/start/introduction) · [中文文档](https://muse-player.pages.dev/zh/guide/start/introduction) · [npm](https://www.npmjs.com/package/@muse-player/core)

## Why this exists

- **Pre-rendered, not parsed.** Verovio runs once in Node. The client receives laid-out SVG pages plus a timemap — no MusicXML parser, no engraver, no WASM in the bundle.
- **Static bundle.** `manifest.json`, `data.json` and `page-N.svg` — serve them from any host or CDN.
- **Hooks, not a black box.** Loading, transport, highlighting, auto-scroll, note clicks and audio are separate hooks you can replace one by one.
- **Your audio.** The bundled piano sampler can be swapped for any Tone.js sampler; the transport does not care what makes the sound.

**Hard constraint:** the browser cannot parse MXL. Every score must be pre-rendered first — at build time with the CLI, or on demand on your own server.

## Quick start

### 1. Render a score (Node 18+)

```bash
npx muse-render score.mxl -o public/score
```

Writes `manifest.json`, `data.json` and `page-1.svg …` to `public/score/`. Full option list: `npx muse-render --help`.

### 2. Play it (React 18+)

```bash
pnpm add @muse-player/core
```

```tsx
import { useEffect, useRef } from "react";
import { ScoreRenderer, usePlayback, useScore } from "@muse-player/core";

function Score() {
  const containerReference = useRef<HTMLDivElement>(null);
  const { loadResult, midiBase64, svg, timeMap } = useScore();
  const { play } = usePlayback(midiBase64, timeMap, time => { /* page + highlight updates */ });

  useEffect(() => { void loadResult("/score/manifest.json"); }, [loadResult]);

  return <ScoreRenderer containerRef={containerReference} fit="width" svg={svg} />;
}
```

The [demo app](apps/demo/src/app.tsx) is the complete wiring: score loading, playback, highlighting, auto-scroll and note-click seeking.

## The bundle

```
public/score/
  manifest.json    # scoreData + data URL + page URLs — feed this to useScore()
  data.json        # midiBase64, timemap (seconds), elementAttributes
  page-1.svg       # one SVG per rendered page
```

That is the whole contract between the Node and browser pipelines.

## Packages

| Package | Role | Install |
|---|---|---|
| [`@muse-player/core`](packages/core) | React hooks + `ScoreRenderer` | `pnpm add @muse-player/core` |
| [`@muse-player/component`](packages/component) | `PlaybackControls` (StyleX) | `pnpm add @muse-player/component` |
| [`@muse-player/server`](packages/server) | `renderScore()` on Node via Verovio WASM | `pnpm add @muse-player/server` |
| [`@muse-player/cli`](packages/cli) | `muse-render` command | `npx muse-render` |
| [`@muse-player/instruments`](packages/instruments) | Piano sample manifest + audio | `pnpm add @muse-player/instruments` |

## Architecture

```mermaid
flowchart LR
  A["score.mxl"] --> B["@muse-player/server / muse-render<br/>Node + Verovio WASM"]
  B --> C["static bundle<br/>manifest.json · data.json · page-N.svg"]
  C --> D["useScore"]
  D --> E["ScoreRenderer"]
  D --> F["usePlayback (Tone.js)"]
  F --> G["timemap"]
  G --> H["useNoteHighlight · useAutoScroll · useNoteClick"]
```

## Working in this repo

```bash
pnpm install      # install
pnpm dev          # demo app + watchers
pnpm build        # all packages and apps
pnpm lint         # eslint across workspaces
```

| Path | Contents |
|---|---|
| [`packages/`](packages) | The five published packages (core, component, server, cli, instruments) |
| [`apps/demo/`](apps/demo) | Integration demo: every hook wired end to end |
| [`website/`](website) | Docs site (Rspress, EN/ZH) and hosted demo, deployed to Cloudflare Pages |
| [`.github/workflows/`](.github/workflows) | npm release and docs deploy pipelines |

## FAQ

**Can the browser load a raw `.mxl` file?** No. Render it first with `@muse-player/server` or `muse-render`; the client only consumes the bundle.

**Can I render on demand instead of at build time?** Yes — call `renderScore(buffer)` inside your API route and stream the same files back.

**Does it work with React 19?** Yes. Peer dependency is `react >=18`; the demo runs on React 19.

**Which scores are supported?** Anything Verovio can engrave, including repeats and voltas — repeated ids are canonicalized on both ends so highlighting stays correct. The repo's demo fixture has no repeat marks; test repeat-heavy scores separately.

## Documentation

- [Introduction](https://muse-player.pages.dev/guide/start/introduction) — what the library does and why
- [Getting started](https://muse-player.pages.dev/guide/start/getting-started) — step-by-step setup
- [Architecture](https://muse-player.pages.dev/guide/start/architecture) — render pipeline and bundle contracts
- [API reference](https://muse-player.pages.dev/api/) — hooks, components, CLI and server
- [中文文档](https://muse-player.pages.dev/zh/guide/start/introduction)

## Contributing & releases

Issues and pull requests are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md). npm publishing runs only through GitHub Actions; follow [RELEASE.md](RELEASE.md), never `pnpm publish` from a machine.

## License

[MIT](LICENSE) © Trapar waves
