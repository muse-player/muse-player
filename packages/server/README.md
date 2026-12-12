# @muse-player/server

[![npm](https://img.shields.io/npm/v/@muse-player/server.svg)](https://www.npmjs.com/package/@muse-player/server)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](../../LICENSE)

Render MXL/MusicXML to a static score bundle on Node, using Verovio compiled to WASM.

Node-only: the browser never sees Verovio.

## Install

```bash
pnpm add @muse-player/server
```

## Quick example

```ts
import { readFileSync } from "node:fs";
import { renderScore } from "@muse-player/server";

const buffer = readFileSync("score.mxl");
const result = await renderScore(buffer, { pageWidth: 1300, scale: 40 });

// result.scoreData.title = "score" by default
// result.svgPages        — one SVG string per page
// result.midiBase64      — the MIDI track, base64
// result.timemap         — TimeMapEntry[] (seconds)
// result.elementAttributes — per-xml-id attributes used for highlighting
```

Write it out yourself, or let the [CLI](https://www.npmjs.com/package/@muse-player/cli) do it:

```bash
npx muse-render score.mxl -o public/score
```

## API

| Export | Signature |
|---|---|
| `renderScore` | `(mxlBuffer: ArrayBuffer \| Buffer, options?: RenderOptions) => Promise<ScoreRenderResult>` |

`RenderOptions` extends Verovio options, including `pageWidth` (SVG units, default `1300`) and `scale` (default `40`).

`ScoreRenderResult`:

| Field | Type |
|---|---|
| `svgPages` | `string[]` |
| `midiBase64` | `string` |
| `timemap` | `TimeMapEntry[]` |
| `elementAttributes` | `Record<string, Record<string, string>>` |
| `scoreData` | `{ title: string; totalPages: number }` |

The toolkit is cached at module level, so repeated renders in one process reuse the same Verovio instance.

## Links

- [Demo](https://muse-player.pages.dev/demo) · [Docs](https://muse-player.pages.dev/guide/start/getting-started) · [Repository](https://github.com/muse-player/muse-player)

## License

[MIT](../../LICENSE) © Trapar waves
