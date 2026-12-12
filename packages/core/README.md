# @muse-player/core

[![npm version](https://img.shields.io/npm/v/@muse-player/core)](https://www.npmjs.com/package/@muse-player/core)
[![license](https://img.shields.io/npm/l/@muse-player/core)](../../LICENSE)

React components and hooks for MXL/MusicXML score rendering and MIDI playback.

## Installation

```bash
pnpm add @muse-player/core react react-dom
```

`@muse-player/core` depends on `@muse-player/instruments` for piano samples, and pulls in `tone` and `@tonejs/midi` as runtime dependencies. React 18+ is a peer dependency.

## Components

### `<ScoreRenderer>`

Renders an SVG score page inside a scrollable container.

```tsx
import { ScoreRenderer } from "@muse-player/core";

<ScoreRenderer containerRef={ref} svg={svgString} />
```

| Prop | Type | Description |
|------|------|-------------|
| `containerRef` | `RefObject<HTMLDivElement>` | Ref to the scrollable container (used by auto-scroll and note highlight) |
| `svg` | `string` | SVG markup for the current page |

UI controls such as `<PlaybackControls>` have moved to [`@muse-player/component`](../component/README.md).

## Hooks

### `useScore()`

Loads pre-rendered score data from a manifest URL (produced by `@muse-player/server` or `@muse-player/cli`).

```tsx
const {
  loadResult,       // (url: string) => void — load manifest.json
  svg,              // current page SVG string
  currentPage,      // current page number (1-based)
  totalPages,       // total page count
  renderPage,       // (page: number) => void — switch page
  midiBase64,       // base64-encoded MIDI data
  timeMap,          // TimeMapEntry[] for note synchronization
  scoreData,        // { title, totalPages }
  getElementsAtTime,// (ms) => { notes: string[], page: number }
  getTimeForElement,// (xmlId) => number | null — null when the id is not in the timemap
  getElementAttr,   // (xmlId) => Record<string, string>
  loading,          // boolean
  error,            // string | null
} = useScore();
```

### `usePlayback(midiBase64, timeMap, onTimeUpdate?, onNotesUpdate?, instrument?)`

MIDI playback engine powered by Tone.js. Parses base64 MIDI, schedules notes, tracks current time/measure/active notes.

```tsx
const {
  play,             // () => Promise<void>
  pause,            // () => void
  stop,             // () => void
  seek,             // (seconds: number) => void — seeks and highlights the notes there; works before audio init, the first play() starts from that position
  seekToMeasure,    // (measureIndex: number) => void
  updateTempo,      // (bpm: number) => void
  playing,          // boolean
  currentTime,      // seconds
  totalDuration,    // seconds
  currentMeasure,   // 0-based notated measure index (repeat passes map back)
  currentMeasureId, // XML id of the current measure element ("" if unknown)
  tempo,            // current BPM
} = usePlayback(midiBase64, timeMap, onTimeUpdate, onNotesUpdate, instrument);
```

### `usePianoSampler(options?)`

Loads piano samples from `@muse-player/instruments` via Tone.js Sampler. Returns a stateful object.

```tsx
const { ready, loading, error, sampler } = usePianoSampler({
  baseUrl: "/piano/", // optional — override sample URL base
});

// Pass sampler to usePlayback for realistic audio
usePlayback(midiBase64, timeMap, onTimeUpdate, onNotesUpdate,
  ready ? { sampler } : null
);
```

### `useAutoScroll(containerRef, currentMeasureId, isPlaying)`

Auto-scrolls the score container to follow playback, positioning the current measure element (`currentMeasureId`) in view. Pauses on manual scroll (5s cooldown).

```tsx
const { autoScrollEnabled, setAutoScrollEnabled } = useAutoScroll(
  containerRef, currentMeasureId, playing
);
```

### `useNoteHighlight(containerRef, activeNoteIds, getElementAttribute)`

Draws colored highlight overlays on active notes. Right hand (staff 1) is blue, left hand (staff 2) is red.

```tsx
useNoteHighlight(containerRef, activeNoteIds, getElementAttr);
```

### `useNoteClick(containerRef, { getTimeForElement, onNoteClick })`

Seeks when a note on the score is clicked. Hit-testing walks up from the click target, so noteheads and glyphs resolve to the enclosing note id; a chord-level stem or augmentation dot resolves to that chord's earliest note. Elements outside the timemap (measures, clefs, dynamics) are inert. The container gets `cursor: pointer` while hovering a clickable note.

```tsx
const handleNoteClick = useCallback((_xmlId: string, time: number) => {
  seek(time);
}, [seek]);

useNoteClick(containerRef, { getTimeForElement, onNoteClick: handleNoteClick });
```

## Types

```ts
interface TimeMapEntry {
  tstamp: number;   // milliseconds
  qstamp: number;
  on?: string[];    // note XML IDs starting at this time
  off?: string[];   // note XML IDs ending at this time
  measureOn?: string; // XML ID of the measure starting at this time
  tempo?: number;
}

interface ScoreManifest {
  data: string;           // path to data.json
  pages: string[];        // paths to page SVGs
  scoreData: { title: string; totalPages: number };
}

interface ScoreDataFile {
  elementAttributes: ElementAttributes;
  midiBase64: string;
  timemap: TimeMapEntry[];
}

interface ScoreRenderResult {
  elementAttributes: ElementAttributes;
  midiBase64: string;
  scoreData: { title: string; totalPages: number };
  svgPages: string[];
  timemap: TimeMapEntry[];
}
```

## Build

```bash
pnpm build
```

Built with Rslib (ESM, unbundled, DTS generation, React plugin).

## Related Packages

| Package | Description |
|---------|-------------|
| [`@muse-player/component`](../component) | UI components (PlaybackControls) styled with StyleX |
| [`@muse-player/server`](../server) | Node.js server-side MXL rendering via Verovio WASM |
| [`@muse-player/cli`](../cli) | CLI tool for pre-rendering MXL files to static assets |
| [`@muse-player/instruments`](../instruments) | Piano sample manifests and audio files |

## License

[MIT](../../LICENSE)
