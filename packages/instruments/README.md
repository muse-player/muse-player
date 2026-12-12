# @muse-player/instruments

[![npm](https://img.shields.io/npm/v/@muse-player/instruments.svg)](https://www.npmjs.com/package/@muse-player/instruments)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](../../LICENSE)

Piano sample manifest (84 notes, C1–B7) and URL helpers for [`usePianoSampler`](https://www.npmjs.com/package/@muse-player/core).

Ships raw TypeScript, no build step, no runtime dependencies.

## Install

```bash
pnpm add @muse-player/instruments
```

## API

| Export | Type | Meaning |
|---|---|---|
| `PIANO_MANIFEST` | `Record<string, string>` | Note name → sample file name (`C1` … `B7`) |
| `getPianoSampleUrls(baseUrl?)` | `Record<string, string>` | Note name → full URL, keyed for `Tone.Sampler` |
| `PIANO_CDN_URL` | `string` | Default sample host (tonejs-instruments piano) |

## Quick example

```tsx
import { usePianoSampler } from "@muse-player/core";

// Three anchors sound immediately; the rest fill in while the first notes play.
const sampler = usePianoSampler({
  anchors: ["C2", "C4", "C6"],
  fillAnchors: ["A2", "E3", "A3", "B3", "C5", "E5", "A5", "C7"],
  lazy: true,
});
```

Omit `anchors` to load the entire set. Point `baseUrl` at your own CDN to self-host the files.

## Self-hosting the samples

`pnpm --filter @muse-player/instruments download:piano` re-downloads the sample set from the source CDN into `samples/piano/` (needs network). The files are not part of the published package payload by default — copy the ones you want to your static host.

## Links

- [Demo](https://muse-player.pages.dev/demo) · [Docs](https://muse-player.pages.dev/guide/start/getting-started) · [Repository](https://github.com/muse-player/muse-player)

## License

[MIT](../../LICENSE) © Trapar waves
