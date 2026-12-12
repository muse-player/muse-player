export interface ElementAttributes {
  /**
   * Verovio element attributes keyed by XML id. Playback notes also carry
   * `staff`, the 1-based staff the note is engraved on (`"1"` is the right
   * hand of a piano grand staff). Bundles rendered before `staff` was emitted
   * omit it; treat a missing value as `"1"`.
   */
  [xmlId: string]: Record<string, string>;
}

export interface ScoreDataFile {
  elementAttributes: ElementAttributes;
  midiBase64: string;
  timemap: TimeMapEntry[];
}

export interface ScoreManifest {
  data: string;
  pages: string[];
  scoreData: { title: string; totalPages: number };
}

export interface ScoreRenderResult {
  elementAttributes: ElementAttributes;
  midiBase64: string;
  scoreData: { title: string; totalPages: number };
  svgPages: string[];
  timemap: TimeMapEntry[];
}

export interface TimeMapEntry {
  measureOn?: string;
  off?: string[];
  on?: string[];
  qstamp: number;
  tempo?: number;
  tstamp: number;
}
