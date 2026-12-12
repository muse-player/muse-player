---
description: Muse Player renders MXL to static SVG and MIDI on Node, then plays, highlights and auto-scrolls it in React.
---

# Introduction

You give Muse Player an MXL file. It gives back SVG pages, a MIDI track and a timemap — static files you serve like images. In the browser, four React hooks play the score, highlight the sounding notes and follow the page.

**Sheet music that plays itself, without parsing anything in the browser.**

:::warning
`@muse-player/core` **cannot** load or parse raw MXL/MusicXML in the browser. Every score **must** be pre-rendered first by `@muse-player/server` or the `muse-render` CLI. The client only consumes the pre-rendered bundle: `manifest.json`, `data.json` and the SVG pages.
:::

## See it running

- [Play the demo](/demo) — the Moonlight first movement, rendered once and played from static files.
- [Home page](/) — Für Elise inline, with the install snippet and the architecture sketch.

## Why it is shaped this way

- **Engraving happens once, on Node.** Verovio is CPU work. Doing it at build time (CLI) or on demand (server API) keeps the client thin, deterministic and free of a rendering engine.
- **The bundle is static.** One manifest, one JSON, a handful of SVGs. Any static host or CDN can serve it; there is nothing to parse and nothing to warm up.
- **Hooks, not a black box.** Loading, transport, highlighting, auto-scroll and audio are separate hooks, so you can replace any single piece.
- **Your audio.** The bundled piano sampler can be swapped for your own Tone.js sampler; the transport does not care what makes the sound.
- **Five focused packages.** Take the whole player, or only the renderer, or only the CLI.

## How it works

1. **Pre-render (required)** — render an MXL file to static assets with `@muse-player/server` or `node packages/cli/...` / `npx muse-render`.
2. **Load** — fetch `manifest.json` through `useScore`.
3. **Render** — draw the SVG pages with `ScoreRenderer` (`fit="width"` scrolls, `fit="page"` fits the frame).
4. **Play** — drive the MIDI track with `usePlayback`, optionally through `usePianoSampler`.
5. **Sync** — add `useNoteHighlight` and `useAutoScroll`; click a note with `useNoteClick` to seek.

The rating out of the bundle is deliberately boring: `midiBase64`, `timemap` (seconds), `elementAttributes` and SVG page strings. That is the whole contract.

## Packages

| Package | Role |
|---|---|
| `@muse-player/core` | React hooks plus `ScoreRenderer`; consumes the pre-rendered bundle |
| `@muse-player/component` | `PlaybackControls`, styled with StyleX |
| `@muse-player/server` | `renderScore(mxlBuffer, options?)` on Node via Verovio WASM |
| `@muse-player/cli` | `muse-render` — the same renderer as a command |
| `@muse-player/instruments` | Piano sample manifest and sample URLs |

## What people build with it

- **Practice tools** — click a note to jump to that moment, loop a bar, slow the tempo.
- **Teaching aids** — right hand blue, left hand red, pages turning with the music.
- **Score readers** — render a library once, then serve pages like images.

## Next steps

- [Getting started](/guide/start/getting-started) — install, render a score, wire the player.
- [Architecture](/guide/start/architecture) — the data flow and package boundaries.
- [API reference](/api/) — every hook, component and option.
