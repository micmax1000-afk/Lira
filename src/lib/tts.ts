import { KOKORO_MODEL, type NeuralVoice } from "@/lib/voices";
import { concatPcm, splitForSpeech } from "@/lib/wav";

export type SpeechAudio = {
  samples: Float32Array;
  sampleRate: number;
};

type HubProgress = {
  status?: string;
  file?: string;
  name?: string;
  progress?: number;
  loaded?: number;
  total?: number;
};

export type LoadProgress = {
  percent: number;
  label: string;
};

type KokoroLike = {
  generate: (
    text: string,
    options?: { voice?: string; speed?: number },
  ) => Promise<{ audio: Float32Array; sampling_rate: number }>;
};

let kokoroPromise: Promise<KokoroLike> | null = null;
const mmsCache = new Map<string, Promise<(text: string) => Promise<{ audio: Float32Array; sampling_rate: number }>>>();

function asProgress(info: unknown): HubProgress {
  if (!info || typeof info !== "object") return {};
  return info as HubProgress;
}

export function trackProgress(onProgress: (progress: LoadProgress) => void) {
  const files = new Map<string, HubProgress>();
  return (info: unknown) => {
    const item = asProgress(info);
    const key = item.file || item.name || item.status || "model";
    files.set(key, item);
    let loaded = 0;
    let total = 0;
    for (const file of files.values()) {
      if (!file.total || file.total <= 0) continue;
      total += file.total;
      const ratio = file.loaded ?? Math.round(((file.progress ?? 0) / 100) * file.total);
      loaded += ratio;
    }
    const percent = total > 0 ? Math.min(99, Math.round((loaded / total) * 100)) : 0;
    const status = item.status === "ready" ? "Modello pronto" : "Scarico da Hugging Face";
    onProgress({ percent, label: percent > 0 ? `${status} · ${percent}%` : status });
  };
}

async function prepareRuntime() {
  const tf = await import("@huggingface/transformers");
  const wasm = tf.env.backends.onnx.wasm;
  if (wasm) wasm.numThreads = 1;
  return tf;
}

export function loadKokoro(onProgress: (progress: LoadProgress) => void): Promise<KokoroLike> {
  if (!kokoroPromise) {
    const report = trackProgress(onProgress);
    const pending = (async () => {
      await prepareRuntime();
      const { KokoroTTS } = await import("kokoro-js");
      const model = await KokoroTTS.from_pretrained(KOKORO_MODEL, {
        dtype: "q8",
        device: "wasm",
        progress_callback: report,
      });
      const engine: KokoroLike = {
        generate: async (text, options) => {
          const audio = await model.generate(text, {
            voice: options?.voice as "af_heart" | undefined,
            speed: options?.speed,
          });
          return { audio: audio.audio, sampling_rate: audio.sampling_rate };
        },
      };
      return engine;
    })();
    kokoroPromise = pending;
    pending.catch(() => {
      if (kokoroPromise === pending) kokoroPromise = null;
    });
  }
  return kokoroPromise;
}

function loadMms(modelId: string, onProgress: (progress: LoadProgress) => void) {
  let pending = mmsCache.get(modelId);
  if (!pending) {
    const report = trackProgress(onProgress);
    pending = (async () => {
      const tf = await prepareRuntime();
      const synth = await tf.pipeline("text-to-speech", modelId, {
        dtype: "q8",
        device: "wasm",
        progress_callback: report,
      });
      return async (text: string) => {
        const audio = await synth(text, {});
        return { audio: audio.audio, sampling_rate: audio.sampling_rate };
      };
    })();
    mmsCache.set(modelId, pending);
    pending.catch(() => {
      mmsCache.delete(modelId);
    });
  }
  return pending;
}

export async function synthesizeNeural(
  voice: NeuralVoice,
  text: string,
  speed: number,
  onProgress: (progress: LoadProgress) => void,
): Promise<SpeechAudio> {
  if (voice.kind === "piper") {
    return synthesizePiper(voice.id, text, onProgress);
  }
  const parts = splitForSpeech(text);
  if (voice.kind === "kokoro") {
    const tts = await loadKokoro(onProgress);
    const chunks: Float32Array[] = [];
    let sampleRate = 24000;
    for (const part of parts) {
      const audio = await tts.generate(part, { voice: voice.id, speed });
      sampleRate = audio.sampling_rate;
      chunks.push(audio.audio);
    }
    return { samples: concatPcm(chunks, sampleRate), sampleRate };
  }
  if (!voice.model) throw new Error("Modello mancante per questa voce.");
  const synth = await loadMms(voice.model, onProgress);
  const chunks: Float32Array[] = [];
  let sampleRate = 16000;
  for (const part of parts) {
    const audio = await synth(part);
    sampleRate = audio.sampling_rate;
    chunks.push(audio.audio);
  }
  return { samples: concatPcm(chunks, sampleRate), sampleRate };
}

const ORT_WASM = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/";

function pinSingleThread() {
  if (typeof navigator === "undefined") return;
  try {
    Object.defineProperty(navigator, "hardwareConcurrency", {
      configurable: true,
      get: () => 1,
    });
  } catch {
    // Threaded WASM needs cross-origin isolation, which this page does not use.
  }
}

async function decodeWavBlob(blob: Blob): Promise<SpeechAudio> {
  const ctx = new AudioContext();
  try {
    const audio = await ctx.decodeAudioData(await blob.arrayBuffer());
    return {
      samples: new Float32Array(audio.getChannelData(0)),
      sampleRate: audio.sampleRate,
    };
  } finally {
    await ctx.close();
  }
}

export async function synthesizePiper(
  voiceId: string,
  text: string,
  onProgress: (progress: LoadProgress) => void,
): Promise<SpeechAudio> {
  pinSingleThread();
  const { TtsSession, WASM_BASE } = await import("@mintplex-labs/piper-tts-web");
  if (TtsSession._instance && TtsSession._instance.voiceId !== voiceId) {
    TtsSession._instance = null;
  }
  const session = new TtsSession({
    voiceId,
    progress: (progress) => {
      if (progress.url?.startsWith("tts://")) return;
      const percent =
        progress.total > 0 ? Math.min(99, Math.round((progress.loaded / progress.total) * 100)) : 0;
      onProgress({
        percent,
        label: percent > 0 ? `Scarico la voce italiana · ${percent}%` : "Scarico la voce italiana",
      });
    },
    wasmPaths: {
      onnxWasm: ORT_WASM,
      piperData: `${WASM_BASE}.data`,
      piperWasm: `${WASM_BASE}.wasm`,
    },
  });
  if (session.waitReady instanceof Promise) await session.waitReady;
  const blob = await session.predict(text);
  onProgress({ percent: 100, label: "Modello pronto" });
  return decodeWavBlob(blob);
}

export function speakDevice(
  text: string,
  voice: SpeechSynthesisVoice,
  rate: number,
  pitch: number,
): Promise<void> {
  const synth = window.speechSynthesis;
  synth.cancel();
  return new Promise((resolve, reject) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang || "it-IT";
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.onend = () => resolve();
    utterance.onerror = (event) => {
      if (event.error === "interrupted" || event.error === "canceled") {
        resolve();
        return;
      }
      reject(new Error("Il sintetizzatore del dispositivo ha rifiutato la lettura."));
    };
    synth.speak(utterance);
  });
}

export function stopDevice() {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
}
