# @muse-player/component

[![npm](https://img.shields.io/npm/v/@muse-player/component.svg)](https://www.npmjs.com/package/@muse-player/component)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](../../LICENSE)

`PlaybackControls` — the transport bar for a Muse Player score: play/pause, stop, seek, tempo and measure readout, styled with StyleX.

## Install

```bash
pnpm add @muse-player/component
```

```ts
import "@muse-player/component/style.css";
```

The stylesheet must be imported once; the component renders without it but looks unstyled.

## Quick example

```tsx
import { PlaybackControls } from "@muse-player/component";
import "@muse-player/component/style.css";

<PlaybackControls
  currentMeasure={currentMeasure}
  currentTime={currentTime}
  onPause={pause}
  onPlay={play}
  onSeek={seek}
  onStop={stop}
  onTempoChange={updateTempo}
  playing={playing}
  tempo={tempo}
  totalDuration={totalDuration}
/>;
```

Every prop comes straight from [`usePlayback`](https://www.npmjs.com/package/@muse-player/core) — the component holds no playback state of its own.

## Props

| Prop | Type | Notes |
|---|---|---|
| `playing` | `boolean` | Drives the play/pause icon |
| `currentTime` | `number` | Seconds |
| `totalDuration` | `number` | Seconds |
| `currentMeasure` | `number` | Measure readout (`M.12`) |
| `tempo` | `number` | BPM |
| `onPlay` / `onPause` / `onStop` | `() => void` | Transport controls |
| `onSeek` | `(seconds: number) => void` | Click on the progress bar |
| `onTempoChange` | `(bpm: number) => void` | Tempo slider |

## Links

- [Demo](https://muse-player.pages.dev/demo) — the shipped controls in use · [Docs](https://muse-player.pages.dev/guide/start/getting-started) · [Repository](https://github.com/muse-player/muse-player)

## License

[MIT](../../LICENSE) © Trapar waves
