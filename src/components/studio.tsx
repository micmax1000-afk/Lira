import { useEffect, useMemo, useRef, useState } from "react";
import {
  Download,
  History,
  Loader2,
  MonitorSmartphone,
  Play,
  Square,
  Waves,
} from "lucide-react";
import { speakDevice, stopDevice, synthesizeNeural, type LoadProgress } from "@/lib/tts";
import { encodeWav, waveformPeaks } from "@/lib/wav";
import {
  FILTERS,
  NEURAL_VOICES,
  langOf,
  neuralById,
  type FilterId,
} from "@/lib/voices";

const DEFAULT_TEXT =
  "Ciao. Questo è Lira. In italiano puoi usare Paola o Riccardo, voci neurali che restano nel browser. Le voci del dispositivo, se ci sono, partono subito.";

const DRAFT_KEY = "lira-draft-v1";
const TAKES_KEY = "lira-takes-v1";
const MAX_CHARS = 1200;

type Take = {
  id: string;
  text: string;
  voiceId: string;
  voiceName: string;
  at: number;
};

type Draft = {
  text: string;
  voiceId: string;
  speed: number;
  pitch: number;
  filter: FilterId;
};

type Phase = "idle" | "loading" | "speaking";

function readDraft(): Draft | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Draft>;
    if (typeof parsed.text !== "string" || typeof parsed.voiceId !== "string") return null;
    return {
      text: parsed.text.slice(0, MAX_CHARS),
      voiceId: parsed.voiceId,
      speed: typeof parsed.speed === "number" ? parsed.speed : 1,
      pitch: typeof parsed.pitch === "number" ? parsed.pitch : 1,
      filter: FILTERS.some((item) => item.id === parsed.filter) ? (parsed.filter as FilterId) : "all",
    };
  } catch {
    return null;
  }
}

function readTakes(): Take[] {
  try {
    const raw = localStorage.getItem(TAKES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Take[];
    return Array.isArray(parsed) ? parsed.slice(0, 8) : [];
  } catch {
    return [];
  }
}

function deviceId(voice: SpeechSynthesisVoice) {
  return `device:${voice.voiceURI}`;
}

function isNeuralId(id: string) {
  return id.startsWith("kokoro:") || id.startsWith("mms:") || id.startsWith("piper:");
}

function neuralFromId(id: string) {
  if (!isNeuralId(id)) return undefined;
  return neuralById(id.slice(id.indexOf(":") + 1));
}

export function Studio() {
  const [text, setText] = useState(DEFAULT_TEXT);
  const [filter, setFilter] = useState<FilterId>("it");
  const [voiceId, setVoiceId] = useState("piper:it_IT-paola-medium");
  const [speed, setSpeed] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [devices, setDevices] = useState<SpeechSynthesisVoice[]>([]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [progress, setProgress] = useState<LoadProgress | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState("Scegli una voce e premi Leggi.");
  const [peaks, setPeaks] = useState<number[]>([]);
  const [playhead, setPlayhead] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [takes, setTakes] = useState<Take[]>([]);
  const [ready, setReady] = useState(false);
  const picked = useRef(false);
  const job = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const urlRef = useRef<string | null>(null);

  useEffect(() => {
    const draft = readDraft();
    if (draft) {
      setText(draft.text);
      setVoiceId(draft.voiceId);
      setSpeed(draft.speed);
      setPitch(draft.pitch);
      setFilter(draft.filter);
      picked.current = true;
    }
    setTakes(readTakes());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const draft: Draft = { text, voiceId, speed, pitch, filter };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  }, [ready, text, voiceId, speed, pitch, filter]);

  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    const load = () => {
      const list = synth.getVoices().filter((voice) => voice.lang);
      list.sort((a, b) => {
        const ai = langOf(a.lang) === "it" ? 0 : 1;
        const bi = langOf(b.lang) === "it" ? 0 : 1;
        if (ai !== bi) return ai - bi;
        return a.name.localeCompare(b.name, "it");
      });
      setDevices(list);
      if (!picked.current) {
        const italian = list.find((voice) => langOf(voice.lang) === "it");
        if (italian) setVoiceId(deviceId(italian));
      }
    };
    load();
    synth.addEventListener("voiceschanged", load);
    return () => synth.removeEventListener("voiceschanged", load);
  }, []);

  useEffect(() => {
    return () => {
      job.current += 1;
      stopDevice();
      audioRef.current?.pause();
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  const neural = neuralFromId(voiceId);
  const device = devices.find((voice) => deviceId(voice) === voiceId);
  const isDevice = Boolean(device);
  const selectedName = device?.name ?? neural?.name ?? "Voce";
  const selectedMeta = device
    ? `Dispositivo · ${device.lang}`
    : neural
      ? `${neural.kind === "piper" ? "Piper" : neural.kind === "kokoro" ? "Kokoro" : "MMS"} · ${neural.langLabel}`
      : "Nessuna voce";

  const visibleNeural = useMemo(() => {
    return NEURAL_VOICES.filter((voice) => filter === "all" || voice.lang === filter);
  }, [filter]);

  const visibleDevices = useMemo(() => {
    return devices.filter((voice) => filter === "all" || langOf(voice.lang) === filter);
  }, [devices, filter]);

  function remember(name: string, id: string, spoken: string) {
    const next: Take[] = [
      { id: `${Date.now()}`, text: spoken.slice(0, 280), voiceId: id, voiceName: name, at: Date.now() },
      ...takes,
    ].slice(0, 8);
    setTakes(next);
    localStorage.setItem(TAKES_KEY, JSON.stringify(next));
  }

  function replaceUrl(next: string | null) {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = next;
    setDownloadUrl(next);
  }

  async function playSamples(samples: Float32Array, sampleRate: number, rate: number, token: number) {
    const blob = encodeWav(samples, sampleRate);
    const url = URL.createObjectURL(blob);
    replaceUrl(url);
    setPeaks(waveformPeaks(samples));
    setPlayhead(0);
    const audio = new Audio(url);
    audioRef.current = audio;
    audio.playbackRate = rate;
    await new Promise<void>((resolve, reject) => {
      const tick = () => {
        if (job.current !== token) return;
        if (audio.duration && Number.isFinite(audio.duration)) {
          setPlayhead(audio.currentTime / audio.duration);
        }
        if (!audio.paused && !audio.ended) requestAnimationFrame(tick);
      };
      audio.onplay = () => requestAnimationFrame(tick);
      audio.onended = () => {
        setPlayhead(1);
        resolve();
      };
      audio.onerror = () => reject(new Error("Impossibile riprodurre l'audio."));
      void audio.play().catch(reject);
    });
  }

  async function speak(sample?: string, overrideId?: string) {
    const spoken = (sample ?? text).trim();
    const id = overrideId ?? voiceId;
    const chosenNeural = neuralFromId(id);
    const chosenDevice = devices.find((voice) => deviceId(voice) === id);
    const name = chosenDevice?.name ?? chosenNeural?.name ?? "Voce";
    if (!spoken) {
      setError("Scrivi qualcosa da leggere.");
      return;
    }
    const token = ++job.current;
    setError(null);
    setPhase(chosenNeural ? "loading" : "speaking");
    setProgress(null);
    audioRef.current?.pause();
    stopDevice();
    try {
      if (chosenDevice) {
        setStatus(`Leggo con ${chosenDevice.name}.`);
        setPeaks([]);
        setPlayhead(0);
        await speakDevice(spoken, chosenDevice, speed, pitch);
      } else if (chosenNeural) {
        setStatus(
          chosenNeural.kind === "kokoro"
            ? "Preparo Kokoro. La prima volta scarica circa 90 MB e poi resta in cache."
            : chosenNeural.kind === "piper"
              ? `Preparo ${chosenNeural.name}. ${chosenNeural.blurb}`
              : `Preparo ${chosenNeural.langLabel}. La prima volta scarica circa 40 MB.`,
        );
        const audio = await synthesizeNeural(chosenNeural, spoken, speed, (next) => {
          if (job.current !== token) return;
          setProgress(next);
          setStatus(next.label);
        });
        if (job.current !== token) return;
        setPhase("speaking");
        setStatus(`Leggo con ${chosenNeural.name}.`);
        const playback = chosenNeural.kind === "kokoro" ? 1 : speed;
        await playSamples(audio.samples, audio.sampleRate, playback, token);
      } else {
        throw new Error("Seleziona una voce dalla lista.");
      }
      if (job.current !== token) return;
      remember(name, id, spoken);
      setPhase("idle");
      setProgress(null);
      setStatus("Fatto. Puoi scaricare il WAV se la voce è neurale.");
    } catch (err) {
      if (job.current !== token) return;
      setPhase("idle");
      setProgress(null);
      const message = err instanceof Error ? err.message : "Lettura non riuscita.";
      setError(message);
      setStatus("Qualcosa si è interrotto. Riprova, o passa a una voce del dispositivo.");
    }
  }

  function stop() {
    job.current += 1;
    audioRef.current?.pause();
    stopDevice();
    setPhase("idle");
    setProgress(null);
    setStatus("Lettura fermata.");
  }

  function choose(id: string) {
    picked.current = true;
    setVoiceId(id);
    setError(null);
  }

  const busy = phase !== "idle";

  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <div>
            <p className="text-xs font-medium tracking-widest text-accent uppercase">Studio vocale</p>
            <h1 className="mt-1 text-5xl leading-none text-fg">Lira</h1>
          </div>
          <p className="max-w-md text-sm text-pretty text-muted">
            Sintesi nel browser, senza mandare il testo a un server. Italiano: Paola e Riccardo.
            Inglese: Kokoro. Altre lingue: MMS. Le voci del dispositivo sono quelle già installate.
          </p>
        </div>
      </header>

      <main className="mx-auto grid w-full min-w-0 max-w-6xl gap-6 px-4 py-6 pb-28 sm:px-6 lg:grid-cols-5 lg:pb-10">
        <section className="flex min-w-0 flex-col gap-4 lg:col-span-3">
          <div className="rounded-card border border-line bg-raised p-4 sm:p-5">
            <div className="flex items-baseline justify-between gap-3">
              <label htmlFor="script" className="text-sm font-medium text-fg">
                Testo
              </label>
              <span className="text-xs text-faint tabular-nums">
                {text.length}/{MAX_CHARS}
              </span>
            </div>
            <textarea
              id="script"
              value={text}
              maxLength={MAX_CHARS}
              onChange={(event) => setText(event.target.value)}
              className="mt-3 min-h-40 w-full resize-y bg-transparent text-base leading-relaxed text-fg outline-none placeholder:text-faint"
              placeholder="Scrivi la frase da leggere"
            />
            <div className="mt-3 flex flex-wrap gap-2">
              <SampleChip
                label="Italiano"
                onClick={() =>
                  setText(
                    "Buongiorno. La sintesi vocale può leggere un messaggio, un capitolo o solo una frase che vuoi sentire prima di inviarla.",
                  )
                }
              />
              <SampleChip
                label="English"
                onClick={() =>
                  setText("Good morning. This is Lira, reading with a neural voice from Hugging Face.")
                }
              />
              <SampleChip
                label="Español"
                onClick={() => setText("Buenos días. Esta frase sirve para probar la voz en español.")}
              />
            </div>
          </div>

          <div className="rounded-card border border-line bg-raised p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-fg">{selectedName}</p>
                <p className="truncate text-xs text-muted">{selectedMeta}</p>
              </div>
              <Waves className="size-5 shrink-0 text-accent" aria-hidden="true" />
            </div>
            <Waveform peaks={peaks} playhead={phase === "speaking" ? playhead : 0} active={phase === "speaking"} />
            <p className="mt-3 min-h-5 text-sm text-muted" role="status">
              {status}
            </p>
            {progress && phase === "loading" ? (
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface" aria-hidden="true">
                <div
                  className="h-full bg-accent transition-[width] duration-200"
                  style={{ width: `${Math.max(progress.percent, 8)}%` }}
                />
              </div>
            ) : null}
            {error ? <p className="mt-2 text-sm text-accent">{error}</p> : null}

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Slider
                label="Velocità"
                value={speed}
                min={0.8}
                max={1.3}
                step={0.05}
                display={speed.toFixed(2)}
                onChange={setSpeed}
              />
              <Slider
                label="Tono"
                value={pitch}
                min={0.7}
                max={1.4}
                step={0.05}
                display={isDevice ? pitch.toFixed(2) : "solo dispositivo"}
                disabled={!isDevice}
                onChange={setPitch}
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {busy ? (
                <button
                  type="button"
                  onClick={stop}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-ink"
                >
                  <Square className="size-4 fill-current" aria-hidden="true" />
                  Ferma
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void speak()}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-ink"
                >
                  <Play className="size-4 fill-current" aria-hidden="true" />
                  Leggi
                </button>
              )}
              {phase === "loading" ? (
                <span className="inline-flex items-center gap-2 text-sm text-muted">
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  Modello
                </span>
              ) : null}
              {downloadUrl && !isDevice ? (
                <a
                  href={downloadUrl}
                  download="lira.wav"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium text-fg"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Scarica WAV
                </a>
              ) : (
                <span className="text-xs text-faint">Il WAV è disponibile dopo una voce Hugging Face.</span>
              )}
            </div>
          </div>

          <div className="rounded-card border border-line bg-raised p-4 sm:p-5">
            <div className="flex items-center gap-2 text-sm font-medium text-fg">
              <History className="size-4 text-muted" aria-hidden="true" />
              Ultime letture
            </div>
            {takes.length === 0 ? (
              <p className="mt-3 text-sm text-muted">Qui restano gli ultimi testi, solo su questo browser.</p>
            ) : (
              <ul className="mt-3 flex flex-col gap-2">
                {takes.map((take) => (
                  <li key={take.id}>
                    <button
                      type="button"
                      onClick={() => {
                        picked.current = true;
                        setText(take.text);
                        setVoiceId(take.voiceId);
                      }}
                      className="flex w-full flex-col items-start gap-1 rounded-xl border border-line px-3 py-2 text-left hover:border-accent"
                    >
                      <span className="line-clamp-2 text-sm text-fg">{take.text}</span>
                      <span className="text-xs text-faint">{take.voiceName}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <aside className="min-w-0 lg:sticky lg:top-4 lg:col-span-2 lg:max-h-screen lg:overflow-y-auto lg:pb-6">
          <div className="rounded-card border border-line bg-raised p-4">
            <h2 className="text-2xl text-fg">Voci</h2>
            <p className="mt-1 text-sm text-muted">
              Italiano: Paola e Riccardo, voci neurali Piper. Se questo browser ha una voce di sistema
              italiana, compare anche sotto «dispositivo».
            </p>
            <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
              {FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  aria-pressed={filter === item.id}
                  className={
                    filter === item.id
                      ? "h-10 shrink-0 rounded-full bg-fg px-3 text-sm font-medium text-bg"
                      : "h-10 shrink-0 rounded-full border border-line px-3 text-sm text-muted"
                  }
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-2" role="listbox" aria-label="Voci disponibili">
              {visibleDevices.map((voice) => (
                <VoiceRow
                  key={deviceId(voice)}
                  name={voice.name}
                  meta={`${voice.lang} · dispositivo`}
                  source="dispositivo"
                  selected={voiceId === deviceId(voice)}
                  onSelect={() => choose(deviceId(voice))}
                  onSample={() => {
                    const id = deviceId(voice);
                    choose(id);
                    void speak("Questa è la voce del dispositivo.", id);
                  }}
                />
              ))}
              {visibleNeural.map((voice) => (
                <VoiceRow
                  key={voice.id}
                  name={voice.name}
                  meta={`${voice.region} · ${voice.gender} · ${voice.blurb}`}
                  source={voice.kind === "kokoro" ? "Kokoro" : voice.kind === "piper" ? "Piper" : "MMS"}
                  selected={voiceId === `${voice.kind}:${voice.id}`}
                  onSelect={() => choose(`${voice.kind}:${voice.id}`)}
                  onSample={() => {
                    const id = `${voice.kind}:${voice.id}`;
                    choose(id);
                    void speak(voice.sample, id);
                  }}
                />
              ))}
              {visibleDevices.length === 0 && visibleNeural.length === 0 ? (
                <p className="rounded-xl border border-dashed border-line px-3 py-4 text-sm text-muted">
                  Nessuna voce in questo filtro.
                </p>
              ) : null}
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

function SampleChip({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="h-9 rounded-full border border-line px-3 text-xs font-medium text-muted hover:text-fg"
    >
      {label}
    </button>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  display,
  disabled,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  disabled?: boolean;
  onChange: (value: number) => void;
}) {
  return (
    <label className={disabled ? "text-faint" : "text-fg"}>
      <span className="flex items-center justify-between text-xs font-medium">
        {label}
        <span className="tabular-nums text-muted">{display}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-2 h-11 w-full accent-accent disabled:opacity-40"
      />
    </label>
  );
}

function VoiceRow({
  name,
  meta,
  source,
  selected,
  onSelect,
  onSample,
}: {
  name: string;
  meta: string;
  source: string;
  selected: boolean;
  onSelect: () => void;
  onSample: () => void;
}) {
  const Icon = source === "dispositivo" ? MonitorSmartphone : Waves;
  return (
    <div
      className={
        selected
          ? "flex items-stretch gap-2 rounded-xl border border-accent bg-surface p-2"
          : "flex items-stretch gap-2 rounded-xl border border-line p-2"
      }
    >
      <button
        type="button"
        role="option"
        aria-selected={selected}
        onClick={onSelect}
        className="flex min-w-0 flex-1 items-center gap-3 text-left"
      >
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-bg text-accent">
          <Icon className="size-4" aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium text-fg">{name}</span>
          <span className="block truncate text-xs text-muted">{meta}</span>
        </span>
      </button>
      <button
        type="button"
        onClick={onSample}
        aria-label={`Prova ${name}`}
        className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted hover:text-fg"
      >
        <Play className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}

const LEVELS = ["h-1", "h-2", "h-3", "h-4", "h-6", "h-8", "h-10", "h-12", "h-14", "h-16"] as const;
const IDLE_PEAKS = [
  0.2, 0.35, 0.55, 0.3, 0.7, 0.45, 0.85, 0.4, 0.6, 0.25, 0.5, 0.75, 0.35, 0.9, 0.4, 0.55, 0.2, 0.65,
  0.3, 0.5, 0.8, 0.35, 0.6, 0.25, 0.45, 0.7, 0.3, 0.55,
];

function barClass(peak: number) {
  const index = Math.min(LEVELS.length - 1, Math.round(peak * (LEVELS.length - 1)));
  return LEVELS[index] ?? "h-2";
}

function Waveform({ peaks, playhead, active }: { peaks: number[]; playhead: number; active: boolean }) {
  const data = peaks.length > 0 ? peaks : IDLE_PEAKS;
  return (
    <div
      className="mt-4 flex h-20 items-center gap-1"
      role="img"
      aria-label={peaks.length > 0 ? "Forma d'onda della lettura" : "In attesa dell'audio"}
    >
      {data.map((peak, index) => {
        const played = active && peaks.length > 0 && index / data.length <= playhead;
        return (
          <span
            key={index}
            className={`min-w-0 flex-1 rounded-full ${barClass(peak)} ${played ? "bg-accent" : "bg-line"}`}
          />
        );
      })}
    </div>
  );
}
