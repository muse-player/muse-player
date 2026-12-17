# @muse-player/core

[![npm](https://img.shields.io/npm/v/@muse-player/core.svg)](https://www.npmjs.com/package/@muse-player/core)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](../../LICENSE)

React hooks and `ScoreRenderer` for a **pre-rendered** score bundle: SVG pages, a MIDI track and a timemap.

> Engraving is not done here. `@muse-player/core` cannot parse MXL/MusicXML; render the file first with [`@muse-player/server`](https://www.npmjs.com/package/@muse-player/server) or the `muse-render` CLI.

## Install

```bash
pnpm add @muse-player/core
```

`react` and `react-dom` (>=18) are peer dependencies.

## Quick example

```tsx
import { useScore, ScoreRenderer } from "@muse-player/core";
import { useRef, useEffect } from "react";

function App() {
  const containerReference = useRef<HTMLDivElement>(null);
  const { loadResult, loading, svg } = useScore();

  useEffect(() => {
    void loadResult("/score/manifest.json");
  }, [loadResult]);

  return loading
    ? <p>Loading…</p>
    : <ScoreRenderer containerRef={containerReference} fit="width" svg={svg} />;
}
```

## API

| Export | What it does |
|---|---|
| `useScore()` | Fetches `manifest.json`, then `data.json`; exposes `svg`, `svgPages`, `renderPage`, `midiBase64`, `timeMap`, `getElementsAtTime`, `getElementAttr`, `getTimeForElement`, `totalPages`, `currentPage`, `loading`, `error` |
| `usePlayback(midiBase64, timeMap, onTimeUpdate?, onNotesUpdate?, instrument?)` | Tone.js transport: `play`, `pause`, `stop`, `seek`, `tempo`, `updateTempo`, `currentTime`, `totalDuration`, `currentMeasure`, `currentMeasureId`, `playing` |
| `usePianoSampler(options?)` | Piano sampler; `options`: `baseUrl`, `anchors`, `fillAnchors`, `lazy`. Returns `sampler`, `ready`, `loading`, `error`, `load()` |
| `useNoteHighlight(containerRef, activeNoteIds, getElementAttr)` | Paints sounding notes (right hand blue, left hand red) |
| `useAutoScroll(containerRef, currentMeasureId, playing)` | Keeps the current measure in view; pauses while you scroll |
| `useNoteClick(containerRef, { getTimeForElement, onNoteClick })` | Turns a note click into a seek |
| `ScoreRenderer` | `containerRef`, `svg`, `fit?: "page" \| "width"` — inline layout, no Tailwind required |
| `canonicalizeTimemap`, `canonicalizeElementAttributes` | Strip Verovio `-rend<N>` suffixes from ids; use for any id comparison |

## Bundle contract

```ts
interface ScoreManifest { data: string; pages: string[]; scoreData: { title: string; totalPages: number } }
interface ScoreDataFile { midiBase64: string; timemap: TimeMapEntry[]; elementAttributes: Record<string, Record<string, string>> }
```

## Links

- [Demo](https://muse-player.pages.dev/demo) · [Docs](https://muse-player.pages.dev/guide/start/introduction) · [Repository](https://github.com/muse-player/muse-player)

## License

[MIT](../../LICENSE) © Trapar waves
