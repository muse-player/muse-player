import { getPianoSampleUrls } from "@muse-player/instruments";
import { useCallback, useEffect, useRef, useState } from "react";

export interface PianoSampler extends PianoSamplerState {
  load: () => Promise<void>;
}

export interface PianoSamplerState {
  error: null | string;
  loading: boolean;
  ready: boolean;
  sampler: any | null;
}

export interface UsePianoSamplerOptions {
  /**
   * Notes loaded first; omit to load the whole sample set.
  */
  anchors?: string[];
  /**
   * URL prefix for the sample files; defaults to the bundled CDN.
  */
  baseUrl?: string;
  /**
   * Extra notes added in the background once the anchors are ready.
  */
  fillAnchors?: string[];
  /**
   * Skip the mount-time load; call `load()` instead.
  */
  lazy?: boolean;
}

export function usePianoSampler(options?: UsePianoSamplerOptions): PianoSampler {
  const [state, setState] = useState<PianoSamplerState>({
    error: null,
    loading: false,
    ready: false,
    sampler: null,
  });
  const loadedReference = useRef(false);
  const samplerReference = useRef<any>(null);
  const compressorReference = useRef<any>(null);
  const reverbReference = useRef<any>(null);
  const anchorsKey = options?.anchors?.join("|");
  const fillAnchorsKey = options?.fillAnchors?.join("|");

  const loadSampler = useCallback(async () => {
    if (loadedReference.current)
      return;
    loadedReference.current = true;
    setState(previous => ({ ...previous, loading: true }));

    try {
      const Tone = await import("tone");
      await Tone.start();

      // Create effects chain: Compressor → Reverb → Destination
      const compressor = new Tone.Compressor({
        attack: 0.003,
        knee: 30,
        ratio: 4,
        release: 0.15,
        threshold: -24,
      });
      compressorReference.current = compressor;

      const reverb = new Tone.Reverb({
        decay: 2,
        preDelay: 0.01,
        wet: 0.15,
      });
      reverbReference.current = reverb;
      await reverb.generate();

      compressor.connect(reverb);
      reverb.toDestination();

      // Sparse anchors keep the first click cheap; the rest load in the background.
      const allUrls = getPianoSampleUrls(options?.baseUrl);
      const anchorList = options?.anchors ?? Object.keys(allUrls);
      const urls: Record<string, string> = {};
      for (const note of anchorList) {
        if (Object.prototype.hasOwnProperty.call(allUrls, note)) {
          urls[note] = allUrls[note];
        }
      }

      const sampler = new Tone.Sampler({
        onload: () => {
          samplerReference.current = sampler;
          setState({
            error: null,
            loading: false,
            ready: true,
            sampler,
          });

          // Fill samples are fetched first: registering an unloaded buffer makes Tone throw
          // "buffer is either not set or not loaded" when that note is played.
          void (async () => {
            const filling = sampler as unknown as { add: (note: string, buffer: unknown) => void };
            const fillList = options?.fillAnchors ?? [];
            for (const note of fillList) {
              const known = Object.prototype.hasOwnProperty.call(allUrls, note);
              const alreadyLoaded = Object.prototype.hasOwnProperty.call(urls, note);
              if (!known || alreadyLoaded) {
                continue;
              }
              try {
                const buffer = await Tone.ToneAudioBuffer.fromUrl(allUrls[note]);
                filling.add(note, buffer);
              }
              catch (error) {
                console.error("[piano-sampler] Failed to add fill sample:", note, error);
              }
            }
          })();
        },
        release: 1.2,
        urls,
      });
      sampler.connect(compressor);
    }
    catch (error) {
      const message = error instanceof Error
        ? error.message
        : String(error);
      console.error("[piano-sampler] Failed to initialize:", message);
      setState({
        error: message,
        loading: false,
        ready: false,
        sampler: null,
      });
      loadedReference.current = false;
    }
  }, [anchorsKey, fillAnchorsKey, options?.baseUrl]);

  // Auto-load on mount unless the caller opts into manual loading
  useEffect(() => {
    if (options?.lazy) {
      return;
    }
    void loadSampler();
  }, [loadSampler, options?.lazy]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (samplerReference.current) {
        samplerReference.current.dispose();
        samplerReference.current = null;
      }
      if (compressorReference.current) {
        compressorReference.current.dispose();
        compressorReference.current = null;
      }
      if (!reverbReference.current) {
        return;
      }

      reverbReference.current.dispose();
      reverbReference.current = null;
    };
  }, []);

  return { ...state, load: loadSampler };
}
