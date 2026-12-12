# Demo score provenance

Both MXL files used by the website demo come from the public-domain MusicXML library
[`musetrainer/library`](https://github.com/musetrainer/library) (repo description:
"Public domain MusicXML files"), downloaded from
`https://raw.githubusercontent.com/musetrainer/library/master/scores/`.

| File | Source | Work |
|---|---|---|
| `Fur_Elise.mxl` | `scores/Fur_Elise.mxl` | Beethoven, Bagatelle No. 25 ("Für Elise", WoO 59) — composer died 1827, public domain |
| `Sonate_No._14_Moonlight_1st_Movement.mxl` | `scores/Sonate_No._14_Moonlight_1st_Movement.mxl` | Beethoven, Piano Sonata No. 14, Op. 27 No. 2, first movement — public domain |

The engraved SVG pages and MIDI under `docs/public/demo/` are generated from these
files with `muse-render` (`node packages/cli/dist/cli.js <file.mxl> -o <dir>`), so the
site only ships static artifacts produced by this repository.

`SOURCE-LIBRARY-README.md` is the upstream repository README kept as license evidence.
