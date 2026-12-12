# @muse-player/cli

[![npm](https://img.shields.io/npm/v/@muse-player/cli.svg)](https://www.npmjs.com/package/@muse-player/cli)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](../../LICENSE)

Pre-render an MXL file to the static bundle that [`@muse-player/core`](https://www.npmjs.com/package/@muse-player/core) plays: `manifest.json`, `data.json` and one SVG per page.

## Usage

```bash
npx muse-render score.mxl -o public/score
```

Output:

```
public/score/
  manifest.json   # feed this URL to useScore()
  data.json       # midiBase64, timemap, elementAttributes
  page-1.svg
  page-2.svg
  ...
```

Without `-o`, the bundle lands in `<input-name>.rendered/` next to the input file.

## Options

| Flag | Default | Meaning |
|---|---|---|
| `-o, --output <dir>` | `<name>.rendered/` | Output directory |
| `--pageWidth <number>` | `1300` | Page width in SVG units |
| `--scale <number>` | `40` | Verovio scale factor |
| `-h, --help` | — | Print usage |

Rendering runs in Node through `@muse-player/server` (Verovio WASM), so this never ships to the browser.

## Links

- [Demo](https://muse-player.pages.dev/demo) · [Docs](https://muse-player.pages.dev/guide/start/getting-started) · [Repository](https://github.com/muse-player/muse-player)

## License

[MIT](../../LICENSE) © Trapar waves
