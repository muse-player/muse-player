import { PlaybackControls } from "@muse-player/component";
import {
  ScoreRenderer,
  useAutoScroll,
  useNoteClick,
  useNoteHighlight,
  usePianoSampler,
  usePlayback,
  useScore,
} from "@muse-player/core";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Lang } from "./copy";

// Three anchors sound immediately; the rest fill in while the first notes play.
const SAMPLE_ANCHORS = ["C2", "C4", "C6"];
const SAMPLE_FILL_ANCHORS = [
  "A2",
  "E3",
  "A3",
  "B3",
  "C5",
  "E5",
  "A5",
  "C7",
];

const STATUS: Record<Lang, { error: string; loading: string }> = {
  en: { error: "Could not load this score.", loading: "Loading score…" },
  zh: { error: "这份乐谱加载失败。", loading: "正在加载乐谱…" },
};

interface ScorePlayerProperties {
  caption?: string;
  controls?: "compact" | "library";
  lang: Lang;
  manifestUrl: string;
  meta?: string;
  title?: string;
  wide?: boolean;
}

export function ScorePlayer({
  caption,
  controls = "compact",
  lang,
  manifestUrl,
  meta,
  title,
  wide,
}: ScorePlayerProperties) {
  const containerReference = useRef<HTMLDivElement>(null);
  const [activeNoteIds, setActiveNoteIds] = useState<string[]>([]);
  const pendingPlayReference = useRef(false);

  const {
    currentPage,
    error,
    getElementAttr,
    getElementsAtTime,
    getTimeForElement,
    loading,
    loadResult,
    midiBase64,
    renderPage,
    svg,
    timeMap,
    totalPages,
  } = useScore();

  const sampler = usePianoSampler({
    anchors: SAMPLE_ANCHORS,
    baseUrl: "/piano/",
    fillAnchors: SAMPLE_FILL_ANCHORS,
    lazy: true,
  });

  const handleTimeUpdate = useCallback((time: number) => {
    const result = getElementsAtTime(time * 1000);
    if (result.page > 0) {
      renderPage(result.page);
    }
  }, [getElementsAtTime, renderPage]);

  const handleNotesUpdate = useCallback((noteIds: string[]) => {
    setActiveNoteIds(noteIds);
  }, []);

  const {
    currentMeasure,
    currentMeasureId,
    currentTime,
    pause,
    play,
    playing,
    seek,
    stop,
    tempo,
    totalDuration,
    updateTempo,
  } = usePlayback(
    midiBase64,
    timeMap,
    handleTimeUpdate,
    handleNotesUpdate,
    sampler.ready
      ? { sampler: sampler.sampler }
      : null,
  );

  useEffect(() => {
    void loadResult(manifestUrl);
  }, [loadResult, manifestUrl]);

  useAutoScroll(containerReference, currentMeasureId, playing);
  useNoteHighlight(containerReference, activeNoteIds, getElementAttr);

  const handleNoteClick = useCallback((_xmlId: string, time: number) => {
    seek(time);
  }, [seek]);

  useNoteClick(containerReference, {
    getTimeForElement,
    onNoteClick: handleNoteClick,
  });

  // The first click starts the audio context and loads the anchors.
  const requestPlay = useCallback(() => {
    if (sampler.ready) {
      play();
      return;
    }
    pendingPlayReference.current = true;
    void sampler.load();
  }, [play, sampler]);

  const handleCompactPlay = useCallback(() => {
    if (playing) {
      pause();
      return;
    }
    requestPlay();
  }, [pause, playing, requestPlay]);

  const handleLibraryPlay = useCallback(() => {
    requestPlay();
  }, [requestPlay]);

  const handleStop = useCallback(() => {
    pendingPlayReference.current = false;
    stop();
  }, [stop]);

  useEffect(() => {
    if (!pendingPlayReference.current) {
      return;
    }
    if (sampler.error) {
      pendingPlayReference.current = false;
      return;
    }
    if (!sampler.ready) {
      return;
    }

    pendingPlayReference.current = false;
    play();
  }, [
    play,
    sampler.error,
    sampler.ready,
  ]);

  const status = STATUS[lang];
  const isScoreReady = svg.length > 0;

  return (
    <div>
      <div className="mp-player">
        {title || meta
          ? (
              <div className="mp-player-head">
                <span className="mp-player-title">{title}</span>
                {meta
                  ? <span className="mp-player-meta">{meta}</span>
                  : null}
              </div>
            )
          : null}
        <div className={`mp-player-frame${wide ? " mp-player-frame--wide" : ""}`}>
          {isScoreReady
            ? (
                <div style={{
                  height: "100%",
                  margin: "0 auto",
                  maxWidth: 820,
                  width: "100%",
                }}
                >
                  <ScoreRenderer
                    containerRef={containerReference}
                    fit="width"
                    svg={svg}
                  />
                </div>
              )
            : (
                <div className="mp-player-bar" style={{ borderTop: "none", height: "100%", justifyContent: "center" }}>
                  <span className="mp-player-time">
                    {error ?? (loading ? status.loading : "")}
                  </span>
                </div>
              )}
        </div>
        {controls === "library"
          ? (
              <div style={{ padding: "10px 14px" }}>
                <PlaybackControls
                  currentMeasure={currentMeasure}
                  currentTime={currentTime}
                  onPause={pause}
                  onPlay={handleLibraryPlay}
                  onSeek={seek}
                  onStop={handleStop}
                  onTempoChange={updateTempo}
                  playing={playing}
                  tempo={tempo}
                  totalDuration={totalDuration}
                />
              </div>
            )
          : (
              <div className="mp-player-bar">
                <button
                  aria-label={playing ? "Pause" : "Play"}
                  className="mp-player-button"
                  disabled={loading || sampler.loading}
                  onClick={handleCompactPlay}
                  type="button"
                >
                  {sampler.loading
                    ? "…"
                    : (playing
                        ? "❚❚"
                        : "▶")}
                </button>
                <span className="mp-player-time">{formatTime(currentTime)}</span>
                <input
                  aria-label="Seek"
                  className="mp-range"
                  max={Math.max(totalDuration, 0.01)}
                  min={0}
                  onChange={event => seek(Number(event.target.value))}
                  step={0.01}
                  type="range"
                  value={Math.min(currentTime, totalDuration)}
                />
                <span className="mp-player-time">{formatTime(totalDuration)}</span>
              </div>
            )}
        <div className="mp-player-bar" style={{ borderTop: "none", justifyContent: "flex-end" }}>
          <button
            className="mp-player-button"
            disabled={currentPage <= 1}
            onClick={() => renderPage(currentPage - 1)}
            style={{ background: "transparent", border: "1px solid var(--mp-line)", color: "var(--mp-ink)" }}
            type="button"
          >
            ‹
          </button>
          <span className="mp-page-nav">
            {currentPage}
            {" / "}
            {totalPages}
          </span>
          <button
            className="mp-player-button"
            disabled={currentPage >= totalPages}
            onClick={() => renderPage(currentPage + 1)}
            style={{ background: "transparent", border: "1px solid var(--mp-line)", color: "var(--mp-ink)" }}
            type="button"
          >
            ›
          </button>
        </div>
      </div>
      {caption
        ? <p className="mp-caption">{caption}</p>
        : null}
    </div>
  );
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return "0:00";
  }
  const whole = Math.floor(seconds);
  const minutes = Math.floor(whole / 60);
  const rest = whole % 60;
  return `${String(minutes)}:${String(rest).padStart(2, "0")}`;
}
