import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as MonitorSmartphone, c as Download, i as Play, o as LoaderCircle, r as Square, s as History, t as Waves } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BX3CMxJj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var KOKORO_MODEL = "onnx-community/Kokoro-82M-v1.0-ONNX";
var NEURAL_VOICES = [
	{
		id: "it_IT-paola-medium",
		name: "Paola",
		kind: "piper",
		lang: "it",
		langLabel: "Italiano",
		region: "Italia",
		gender: "Donna",
		blurb: "Voce neurale italiana. Prima lettura: circa 63 MB, poi in cache.",
		sample: "Buongiorno. Questa è Paola, una voce italiana che legge nel browser."
	},
	{
		id: "it_IT-riccardo-x_low",
		name: "Riccardo",
		kind: "piper",
		lang: "it",
		langLabel: "Italiano",
		region: "Italia",
		gender: "Uomo",
		blurb: "Voce neurale italiana, più leggera. Prima lettura: circa 28 MB.",
		sample: "Ciao. Sono Riccardo. Posso leggere un messaggio in italiano, qui nel browser."
	},
	{
		id: "af_heart",
		name: "Heart",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Donna",
		blurb: "La più naturale del catalogo Kokoro.",
		sample: "Life is like a box of chocolates. You never know what you're gonna get."
	},
	{
		id: "af_bella",
		name: "Bella",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Donna",
		blurb: "Morbida, da racconto.",
		sample: "The evening train was late, and the platform smelled like rain."
	},
	{
		id: "af_sarah",
		name: "Sarah",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Donna",
		blurb: "Chiara, da lettura ad alta voce.",
		sample: "Please leave a message after the tone. I will call you back."
	},
	{
		id: "af_nicole",
		name: "Nicole",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Donna",
		blurb: "Asciutta, quasi da studio radio.",
		sample: "The numbers are in. We shipped the build before midnight."
	},
	{
		id: "af_sky",
		name: "Sky",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Donna",
		blurb: "Giovane e leggera.",
		sample: "Hey, I saved you a seat by the window."
	},
	{
		id: "af_nova",
		name: "Nova",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Donna",
		blurb: "Neutra, da assistente.",
		sample: "Your table is ready. Follow me, please."
	},
	{
		id: "af_alloy",
		name: "Alloy",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Donna",
		blurb: "Uniforme, buona per testi lunghi.",
		sample: "Chapter one. The city woke up under a pale sky."
	},
	{
		id: "af_aoede",
		name: "Aoede",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Donna",
		blurb: "Un po' teatrale.",
		sample: "Once upon a time, the river remembered every name."
	},
	{
		id: "af_kore",
		name: "Kore",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Donna",
		blurb: "Ferma, da annuncio.",
		sample: "Boarding starts at gate twelve."
	},
	{
		id: "af_jessica",
		name: "Jessica",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Donna",
		blurb: "Conversata, meno radiofonica.",
		sample: "I think we should take the long way home."
	},
	{
		id: "af_river",
		name: "River",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Donna",
		blurb: "Bassa, un filo ruvida.",
		sample: "Keep the lights off. The stars are enough."
	},
	{
		id: "am_michael",
		name: "Michael",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Uomo",
		blurb: "Narratore, il più usato tra gli uomini.",
		sample: "This is a story about a town that never quite slept."
	},
	{
		id: "am_fenrir",
		name: "Fenrir",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Uomo",
		blurb: "Profonda, da trailer.",
		sample: "Something moved in the dark, just past the trees."
	},
	{
		id: "am_puck",
		name: "Puck",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Uomo",
		blurb: "Vivace, quasi ironica.",
		sample: "Alright, who left the window open again?"
	},
	{
		id: "am_adam",
		name: "Adam",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Uomo",
		blurb: "Piana, da manuale.",
		sample: "Turn the dial slowly until the light turns green."
	},
	{
		id: "am_echo",
		name: "Echo",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Uomo",
		blurb: "Media, da podcast.",
		sample: "Welcome back. Today we talk about sound."
	},
	{
		id: "am_eric",
		name: "Eric",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Uomo",
		blurb: "Diretta, senza ornamenti.",
		sample: "The meeting starts in five minutes."
	},
	{
		id: "am_liam",
		name: "Liam",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Uomo",
		blurb: "Giovane, americana.",
		sample: "I grabbed coffee. Yours is the one with oat milk."
	},
	{
		id: "am_onyx",
		name: "Onyx",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Uomo",
		blurb: "Scura e lenta.",
		sample: "Wait here. I will be back before the hour."
	},
	{
		id: "am_santa",
		name: "Santa",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Stati Uniti",
		gender: "Uomo",
		blurb: "Rotonda, da racconto invernale.",
		sample: "Ho ho. The list is long, but the night is longer."
	},
	{
		id: "bf_emma",
		name: "Emma",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Regno Unito",
		gender: "Donna",
		blurb: "Britannica, precisa.",
		sample: "The museum opens at ten, except on Mondays."
	},
	{
		id: "bf_isabella",
		name: "Isabella",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Regno Unito",
		gender: "Donna",
		blurb: "Britannica, più morbida.",
		sample: "Would you like the window seat or the aisle?"
	},
	{
		id: "bf_alice",
		name: "Alice",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Regno Unito",
		gender: "Donna",
		blurb: "Leggera, da audiolibro.",
		sample: "She folded the letter and did not send it."
	},
	{
		id: "bf_lily",
		name: "Lily",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Regno Unito",
		gender: "Donna",
		blurb: "Giovane, britannica.",
		sample: "The bus is two minutes away, according to the sign."
	},
	{
		id: "bm_george",
		name: "George",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Regno Unito",
		gender: "Uomo",
		blurb: "Britannica, da documentario.",
		sample: "Along this coast, the tide decides the day."
	},
	{
		id: "bm_fable",
		name: "Fable",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Regno Unito",
		gender: "Uomo",
		blurb: "Narrativa, un po' fiabesca.",
		sample: "In a house by the harbour, a clock ran backwards."
	},
	{
		id: "bm_daniel",
		name: "Daniel",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Regno Unito",
		gender: "Uomo",
		blurb: "Ferma, da notiziario.",
		sample: "Good evening. Here is the news."
	},
	{
		id: "bm_lewis",
		name: "Lewis",
		kind: "kokoro",
		lang: "en",
		langLabel: "English",
		region: "Regno Unito",
		gender: "Uomo",
		blurb: "Calma, da spiegazione.",
		sample: "Let me walk you through the three steps."
	},
	{
		id: "mms-spa",
		name: "Sol",
		kind: "mms",
		lang: "es",
		langLabel: "Español",
		region: "MMS",
		gender: "Donna",
		blurb: "Voce unica spagnola, modello MMS.",
		sample: "Hola. Esta es Lira, un estudio de voz en el navegador.",
		model: "Xenova/mms-tts-spa"
	},
	{
		id: "mms-fra",
		name: "Camille",
		kind: "mms",
		lang: "fr",
		langLabel: "Français",
		region: "MMS",
		gender: "Donna",
		blurb: "Voce unica francese, modello MMS.",
		sample: "Bonjour. Voici Lira, un studio de synthèse vocale.",
		model: "Xenova/mms-tts-fra"
	},
	{
		id: "mms-por",
		name: "Lívia",
		kind: "mms",
		lang: "pt",
		langLabel: "Português",
		region: "MMS",
		gender: "Donna",
		blurb: "Voce unica portoghese, modello MMS.",
		sample: "Olá. Esta é a Lira, um estúdio de voz no navegador.",
		model: "Xenova/mms-tts-por"
	},
	{
		id: "mms-deu",
		name: "Greta",
		kind: "mms",
		lang: "de",
		langLabel: "Deutsch",
		region: "MMS",
		gender: "Donna",
		blurb: "Voce unica tedesca, modello MMS.",
		sample: "Guten Tag. Das ist Lira, ein Stimmstudio im Browser.",
		model: "Xenova/mms-tts-deu"
	},
	{
		id: "mms-hin",
		name: "Asha",
		kind: "mms",
		lang: "hi",
		langLabel: "हिन्दी",
		region: "MMS",
		gender: "Donna",
		blurb: "Voce unica hindi, modello MMS.",
		sample: "नमस्ते। यह लिरा है, ब्राउज़र में एक आवाज़ स्टूडियो।",
		model: "Xenova/mms-tts-hin"
	}
];
var FILTERS = [
	{
		id: "all",
		label: "Tutte"
	},
	{
		id: "it",
		label: "Italiano"
	},
	{
		id: "en",
		label: "English"
	},
	{
		id: "es",
		label: "Español"
	},
	{
		id: "fr",
		label: "Français"
	},
	{
		id: "pt",
		label: "Português"
	},
	{
		id: "de",
		label: "Deutsch"
	},
	{
		id: "hi",
		label: "हिन्दी"
	}
];
function neuralById(id) {
	return NEURAL_VOICES.find((voice) => voice.id === id);
}
function langOf(tag) {
	return (tag.toLowerCase().split("-")[0] ?? "") || "und";
}
function encodeWav(samples, sampleRate) {
	const buffer = /* @__PURE__ */ new ArrayBuffer(44 + samples.length * 2);
	const view = new DataView(buffer);
	const write = (offset, text) => {
		for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
	};
	write(0, "RIFF");
	view.setUint32(4, 36 + samples.length * 2, true);
	write(8, "WAVE");
	write(12, "fmt ");
	view.setUint32(16, 16, true);
	view.setUint16(20, 1, true);
	view.setUint16(22, 1, true);
	view.setUint32(24, sampleRate, true);
	view.setUint32(28, sampleRate * 2, true);
	view.setUint16(32, 2, true);
	view.setUint16(34, 16, true);
	write(36, "data");
	view.setUint32(40, samples.length * 2, true);
	let offset = 44;
	for (let i = 0; i < samples.length; i++, offset += 2) {
		const s = Math.max(-1, Math.min(1, samples[i] ?? 0));
		view.setInt16(offset, s < 0 ? s * 32768 : s * 32767, true);
	}
	return new Blob([buffer], { type: "audio/wav" });
}
function concatPcm(chunks, sampleRate, gapSec = .06) {
	const gap = Math.floor(gapSec * sampleRate);
	const total = chunks.reduce((n, c) => n + c.length, 0) + gap * Math.max(0, chunks.length - 1);
	const out = new Float32Array(total);
	let offset = 0;
	chunks.forEach((chunk, index) => {
		out.set(chunk, offset);
		offset += chunk.length;
		if (index < chunks.length - 1) offset += gap;
	});
	return out;
}
function waveformPeaks(samples, bars = 88) {
	if (samples.length === 0) return [];
	const peaks = new Array(bars).fill(0);
	const step = Math.max(1, Math.floor(samples.length / bars));
	for (let i = 0; i < bars; i++) {
		const start = i * step;
		const end = Math.min(samples.length, start + step);
		let max = 0;
		for (let j = start; j < end; j++) max = Math.max(max, Math.abs(samples[j] ?? 0));
		peaks[i] = max;
	}
	const top = Math.max(...peaks, .01);
	return peaks.map((value) => value / top);
}
function splitForSpeech(text, max = 240) {
	const pieces = text.match(/[^.!?\n]+[.!?]?|\n+/g) ?? [text];
	const out = [];
	let buf = "";
	for (const raw of pieces) {
		const piece = raw.trim();
		if (!piece) continue;
		if (piece.length > max) {
			if (buf) out.push(buf);
			buf = "";
			for (let i = 0; i < piece.length; i += max) out.push(piece.slice(i, i + max).trim());
			continue;
		}
		const next = buf ? `${buf} ${piece}` : piece;
		if (next.length > max) {
			if (buf) out.push(buf);
			buf = piece;
		} else buf = next;
	}
	if (buf) out.push(buf);
	return out.length > 0 ? out : [text.trim()].filter(Boolean);
}
var kokoroPromise = null;
var mmsCache = /* @__PURE__ */ new Map();
function asProgress(info) {
	if (!info || typeof info !== "object") return {};
	return info;
}
function trackProgress(onProgress) {
	const files = /* @__PURE__ */ new Map();
	return (info) => {
		const item = asProgress(info);
		const key = item.file || item.name || item.status || "model";
		files.set(key, item);
		let loaded = 0;
		let total = 0;
		for (const file of files.values()) {
			if (!file.total || file.total <= 0) continue;
			total += file.total;
			const ratio = file.loaded ?? Math.round((file.progress ?? 0) / 100 * file.total);
			loaded += ratio;
		}
		const percent = total > 0 ? Math.min(99, Math.round(loaded / total * 100)) : 0;
		const status = item.status === "ready" ? "Modello pronto" : "Scarico da Hugging Face";
		onProgress({
			percent,
			label: percent > 0 ? `${status} · ${percent}%` : status
		});
	};
}
async function prepareRuntime() {
	const tf = await import("../_libs/@huggingface/transformers+[...].mjs").then((n) => n.a);
	const wasm = tf.env.backends.onnx.wasm;
	if (wasm) wasm.numThreads = 1;
	return tf;
}
function loadKokoro(onProgress) {
	if (!kokoroPromise) {
		const report = trackProgress(onProgress);
		const pending = (async () => {
			await prepareRuntime();
			const { KokoroTTS } = await import("../_libs/kokoro-js+phonemizer.mjs").then((n) => n.t);
			const model = await KokoroTTS.from_pretrained(KOKORO_MODEL, {
				dtype: "q8",
				device: "wasm",
				progress_callback: report
			});
			return { generate: async (text, options) => {
				const audio = await model.generate(text, {
					voice: options?.voice,
					speed: options?.speed
				});
				return {
					audio: audio.audio,
					sampling_rate: audio.sampling_rate
				};
			} };
		})();
		kokoroPromise = pending;
		pending.catch(() => {
			if (kokoroPromise === pending) kokoroPromise = null;
		});
	}
	return kokoroPromise;
}
function loadMms(modelId, onProgress) {
	let pending = mmsCache.get(modelId);
	if (!pending) {
		const report = trackProgress(onProgress);
		pending = (async () => {
			const synth = await (await prepareRuntime()).pipeline("text-to-speech", modelId, {
				dtype: "q8",
				device: "wasm",
				progress_callback: report
			});
			return async (text) => {
				const audio = await synth(text, {});
				return {
					audio: audio.audio,
					sampling_rate: audio.sampling_rate
				};
			};
		})();
		mmsCache.set(modelId, pending);
		pending.catch(() => {
			mmsCache.delete(modelId);
		});
	}
	return pending;
}
async function synthesizeNeural(voice, text, speed, onProgress) {
	if (voice.kind === "piper") return synthesizePiper(voice.id, text, onProgress);
	const parts = splitForSpeech(text);
	if (voice.kind === "kokoro") {
		const tts = await loadKokoro(onProgress);
		const chunks = [];
		let sampleRate = 24e3;
		for (const part of parts) {
			const audio = await tts.generate(part, {
				voice: voice.id,
				speed
			});
			sampleRate = audio.sampling_rate;
			chunks.push(audio.audio);
		}
		return {
			samples: concatPcm(chunks, sampleRate),
			sampleRate
		};
	}
	if (!voice.model) throw new Error("Modello mancante per questa voce.");
	const synth = await loadMms(voice.model, onProgress);
	const chunks = [];
	let sampleRate = 16e3;
	for (const part of parts) {
		const audio = await synth(part);
		sampleRate = audio.sampling_rate;
		chunks.push(audio.audio);
	}
	return {
		samples: concatPcm(chunks, sampleRate),
		sampleRate
	};
}
var ORT_WASM = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/";
function pinSingleThread() {
	if (typeof navigator === "undefined") return;
	try {
		Object.defineProperty(navigator, "hardwareConcurrency", {
			configurable: true,
			get: () => 1
		});
	} catch {}
}
async function decodeWavBlob(blob) {
	const ctx = new AudioContext();
	try {
		const audio = await ctx.decodeAudioData(await blob.arrayBuffer());
		return {
			samples: new Float32Array(audio.getChannelData(0)),
			sampleRate: audio.sampleRate
		};
	} finally {
		await ctx.close();
	}
}
async function synthesizePiper(voiceId, text, onProgress) {
	pinSingleThread();
	const { TtsSession, WASM_BASE } = await import("../_libs/mintplex-labs__piper-tts-web.mjs").then((n) => n.t);
	if (TtsSession._instance && TtsSession._instance.voiceId !== voiceId) TtsSession._instance = null;
	const session = new TtsSession({
		voiceId,
		progress: (progress) => {
			if (progress.url?.startsWith("tts://")) return;
			const percent = progress.total > 0 ? Math.min(99, Math.round(progress.loaded / progress.total * 100)) : 0;
			onProgress({
				percent,
				label: percent > 0 ? `Scarico la voce italiana · ${percent}%` : "Scarico la voce italiana"
			});
		},
		wasmPaths: {
			onnxWasm: ORT_WASM,
			piperData: `${WASM_BASE}.data`,
			piperWasm: `${WASM_BASE}.wasm`
		}
	});
	if (session.waitReady instanceof Promise) await session.waitReady;
	const blob = await session.predict(text);
	onProgress({
		percent: 100,
		label: "Modello pronto"
	});
	return decodeWavBlob(blob);
}
function speakDevice(text, voice, rate, pitch) {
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
			reject(/* @__PURE__ */ new Error("Il sintetizzatore del dispositivo ha rifiutato la lettura."));
		};
		synth.speak(utterance);
	});
}
function stopDevice() {
	if (typeof window === "undefined" || !window.speechSynthesis) return;
	window.speechSynthesis.cancel();
}
var DEFAULT_TEXT = "Ciao. Questo è Lira. In italiano puoi usare Paola o Riccardo, voci neurali che restano nel browser. Le voci del dispositivo, se ci sono, partono subito.";
var DRAFT_KEY = "lira-draft-v1";
var TAKES_KEY = "lira-takes-v1";
var MAX_CHARS = 1200;
function readDraft() {
	try {
		const raw = localStorage.getItem(DRAFT_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (typeof parsed.text !== "string" || typeof parsed.voiceId !== "string") return null;
		return {
			text: parsed.text.slice(0, MAX_CHARS),
			voiceId: parsed.voiceId,
			speed: typeof parsed.speed === "number" ? parsed.speed : 1,
			pitch: typeof parsed.pitch === "number" ? parsed.pitch : 1,
			filter: FILTERS.some((item) => item.id === parsed.filter) ? parsed.filter : "all"
		};
	} catch {
		return null;
	}
}
function readTakes() {
	try {
		const raw = localStorage.getItem(TAKES_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed.slice(0, 8) : [];
	} catch {
		return [];
	}
}
function deviceId(voice) {
	return `device:${voice.voiceURI}`;
}
function isNeuralId(id) {
	return id.startsWith("kokoro:") || id.startsWith("mms:") || id.startsWith("piper:");
}
function neuralFromId(id) {
	if (!isNeuralId(id)) return void 0;
	return neuralById(id.slice(id.indexOf(":") + 1));
}
function Studio() {
	const [text, setText] = (0, import_react.useState)(DEFAULT_TEXT);
	const [filter, setFilter] = (0, import_react.useState)("it");
	const [voiceId, setVoiceId] = (0, import_react.useState)("piper:it_IT-paola-medium");
	const [speed, setSpeed] = (0, import_react.useState)(1);
	const [pitch, setPitch] = (0, import_react.useState)(1);
	const [devices, setDevices] = (0, import_react.useState)([]);
	const [phase, setPhase] = (0, import_react.useState)("idle");
	const [progress, setProgress] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [status, setStatus] = (0, import_react.useState)("Scegli una voce e premi Leggi.");
	const [peaks, setPeaks] = (0, import_react.useState)([]);
	const [playhead, setPlayhead] = (0, import_react.useState)(0);
	const [downloadUrl, setDownloadUrl] = (0, import_react.useState)(null);
	const [takes, setTakes] = (0, import_react.useState)([]);
	const [ready, setReady] = (0, import_react.useState)(false);
	const picked = (0, import_react.useRef)(false);
	const job = (0, import_react.useRef)(0);
	const audioRef = (0, import_react.useRef)(null);
	const urlRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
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
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		const draft = {
			text,
			voiceId,
			speed,
			pitch,
			filter
		};
		localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
	}, [
		ready,
		text,
		voiceId,
		speed,
		pitch,
		filter
	]);
	(0, import_react.useEffect)(() => {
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
	(0, import_react.useEffect)(() => {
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
	const selectedMeta = device ? `Dispositivo · ${device.lang}` : neural ? `${neural.kind === "piper" ? "Piper" : neural.kind === "kokoro" ? "Kokoro" : "MMS"} · ${neural.langLabel}` : "Nessuna voce";
	const visibleNeural = (0, import_react.useMemo)(() => {
		return NEURAL_VOICES.filter((voice) => filter === "all" || voice.lang === filter);
	}, [filter]);
	const visibleDevices = (0, import_react.useMemo)(() => {
		return devices.filter((voice) => filter === "all" || langOf(voice.lang) === filter);
	}, [devices, filter]);
	function remember(name, id, spoken) {
		const next = [{
			id: `${Date.now()}`,
			text: spoken.slice(0, 280),
			voiceId: id,
			voiceName: name,
			at: Date.now()
		}, ...takes].slice(0, 8);
		setTakes(next);
		localStorage.setItem(TAKES_KEY, JSON.stringify(next));
	}
	function replaceUrl(next) {
		if (urlRef.current) URL.revokeObjectURL(urlRef.current);
		urlRef.current = next;
		setDownloadUrl(next);
	}
	async function playSamples(samples, sampleRate, rate, token) {
		const blob = encodeWav(samples, sampleRate);
		const url = URL.createObjectURL(blob);
		replaceUrl(url);
		setPeaks(waveformPeaks(samples));
		setPlayhead(0);
		const audio = new Audio(url);
		audioRef.current = audio;
		audio.playbackRate = rate;
		await new Promise((resolve, reject) => {
			const tick = () => {
				if (job.current !== token) return;
				if (audio.duration && Number.isFinite(audio.duration)) setPlayhead(audio.currentTime / audio.duration);
				if (!audio.paused && !audio.ended) requestAnimationFrame(tick);
			};
			audio.onplay = () => requestAnimationFrame(tick);
			audio.onended = () => {
				setPlayhead(1);
				resolve();
			};
			audio.onerror = () => reject(/* @__PURE__ */ new Error("Impossibile riprodurre l'audio."));
			audio.play().catch(reject);
		});
	}
	async function speak(sample, overrideId) {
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
				setStatus(chosenNeural.kind === "kokoro" ? "Preparo Kokoro. La prima volta scarica circa 90 MB e poi resta in cache." : chosenNeural.kind === "piper" ? `Preparo ${chosenNeural.name}. ${chosenNeural.blurb}` : `Preparo ${chosenNeural.langLabel}. La prima volta scarica circa 40 MB.`);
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
			} else throw new Error("Seleziona una voce dalla lista.");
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
	function choose(id) {
		picked.current = true;
		setVoiceId(id);
		setError(null);
	}
	const busy = phase !== "idle";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-bg text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "border-b border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-end sm:justify-between sm:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-widest text-accent uppercase",
					children: "Studio vocale"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 text-5xl leading-none text-fg",
					children: "Lira"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-md text-sm text-pretty text-muted",
					children: "Sintesi nel browser, senza mandare il testo a un server. Italiano: Paola e Riccardo. Inglese: Kokoro. Altre lingue: MMS. Le voci del dispositivo sono quelle già installate."
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto grid w-full min-w-0 max-w-6xl gap-6 px-4 py-6 pb-28 sm:px-6 lg:grid-cols-5 lg:pb-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex min-w-0 flex-col gap-4 lg:col-span-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-card border border-line bg-raised p-4 sm:p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "script",
									className: "text-sm font-medium text-fg",
									children: "Testo"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-faint tabular-nums",
									children: [
										text.length,
										"/",
										MAX_CHARS
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "script",
								value: text,
								maxLength: MAX_CHARS,
								onChange: (event) => setText(event.target.value),
								className: "mt-3 min-h-40 w-full resize-y bg-transparent text-base leading-relaxed text-fg outline-none placeholder:text-faint",
								placeholder: "Scrivi la frase da leggere"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SampleChip, {
										label: "Italiano",
										onClick: () => setText("Buongiorno. La sintesi vocale può leggere un messaggio, un capitolo o solo una frase che vuoi sentire prima di inviarla.")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SampleChip, {
										label: "English",
										onClick: () => setText("Good morning. This is Lira, reading with a neural voice from Hugging Face.")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SampleChip, {
										label: "Español",
										onClick: () => setText("Buenos días. Esta frase sirve para probar la voz en español.")
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-card border border-line bg-raised p-4 sm:p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-sm font-medium text-fg",
										children: selectedName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-xs text-muted",
										children: selectedMeta
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Waves, {
									className: "size-5 shrink-0 text-accent",
									"aria-hidden": "true"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Waveform, {
								peaks,
								playhead: phase === "speaking" ? playhead : 0,
								active: phase === "speaking"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 min-h-5 text-sm text-muted",
								role: "status",
								children: status
							}),
							progress && phase === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 h-1.5 overflow-hidden rounded-full bg-surface",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-accent transition-[width] duration-200",
									style: { width: `${Math.max(progress.percent, 8)}%` }
								})
							}) : null,
							error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-accent",
								children: error
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 grid gap-4 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
									label: "Velocità",
									value: speed,
									min: .8,
									max: 1.3,
									step: .05,
									display: speed.toFixed(2),
									onChange: setSpeed
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
									label: "Tono",
									value: pitch,
									min: .7,
									max: 1.4,
									step: .05,
									display: isDevice ? pitch.toFixed(2) : "solo dispositivo",
									disabled: !isDevice,
									onChange: setPitch
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 flex flex-wrap items-center gap-2",
								children: [
									busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: stop,
										className: "inline-flex h-12 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-ink",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, {
											className: "size-4 fill-current",
											"aria-hidden": "true"
										}), "Ferma"]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void speak(),
										className: "inline-flex h-12 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-ink",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
											className: "size-4 fill-current",
											"aria-hidden": "true"
										}), "Leggi"]
									}),
									phase === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-2 text-sm text-muted",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
											className: "size-4 animate-spin",
											"aria-hidden": "true"
										}), "Modello"]
									}) : null,
									downloadUrl && !isDevice ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: downloadUrl,
										download: "lira.wav",
										className: "inline-flex h-12 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium text-fg",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
											className: "size-4",
											"aria-hidden": "true"
										}), "Scarica WAV"]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-faint",
										children: "Il WAV è disponibile dopo una voce Hugging Face."
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-card border border-line bg-raised p-4 sm:p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-sm font-medium text-fg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, {
								className: "size-4 text-muted",
								"aria-hidden": "true"
							}), "Ultime letture"]
						}), takes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted",
							children: "Qui restano gli ultimi testi, solo su questo browser."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 flex flex-col gap-2",
							children: takes.map((take) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									picked.current = true;
									setText(take.text);
									setVoiceId(take.voiceId);
								},
								className: "flex w-full flex-col items-start gap-1 rounded-xl border border-line px-3 py-2 text-left hover:border-accent",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "line-clamp-2 text-sm text-fg",
									children: take.text
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-faint",
									children: take.voiceName
								})]
							}) }, take.id))
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "min-w-0 lg:sticky lg:top-4 lg:col-span-2 lg:max-h-screen lg:overflow-y-auto lg:pb-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-card border border-line bg-raised p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl text-fg",
							children: "Voci"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: "Italiano: Paola e Riccardo, voci neurali Piper. Se questo browser ha una voce di sistema italiana, compare anche sotto «dispositivo»."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 flex gap-2 overflow-x-auto pb-1",
							children: FILTERS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setFilter(item.id),
								"aria-pressed": filter === item.id,
								className: filter === item.id ? "h-10 shrink-0 rounded-full bg-fg px-3 text-sm font-medium text-bg" : "h-10 shrink-0 rounded-full border border-line px-3 text-sm text-muted",
								children: item.label
							}, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-col gap-2",
							role: "listbox",
							"aria-label": "Voci disponibili",
							children: [
								visibleDevices.map((voice) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceRow, {
									name: voice.name,
									meta: `${voice.lang} · dispositivo`,
									source: "dispositivo",
									selected: voiceId === deviceId(voice),
									onSelect: () => choose(deviceId(voice)),
									onSample: () => {
										const id = deviceId(voice);
										choose(id);
										speak("Questa è la voce del dispositivo.", id);
									}
								}, deviceId(voice))),
								visibleNeural.map((voice) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceRow, {
									name: voice.name,
									meta: `${voice.region} · ${voice.gender} · ${voice.blurb}`,
									source: voice.kind === "kokoro" ? "Kokoro" : voice.kind === "piper" ? "Piper" : "MMS",
									selected: voiceId === `${voice.kind}:${voice.id}`,
									onSelect: () => choose(`${voice.kind}:${voice.id}`),
									onSample: () => {
										const id = `${voice.kind}:${voice.id}`;
										choose(id);
										speak(voice.sample, id);
									}
								}, voice.id)),
								visibleDevices.length === 0 && visibleNeural.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "rounded-xl border border-dashed border-line px-3 py-4 text-sm text-muted",
									children: "Nessuna voce in questo filtro."
								}) : null
							]
						})
					]
				})
			})]
		})]
	});
}
function SampleChip({ label, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: "h-9 rounded-full border border-line px-3 text-xs font-medium text-muted hover:text-fg",
		children: label
	});
}
function Slider({ label, value, min, max, step, display, disabled, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: disabled ? "text-faint" : "text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center justify-between text-xs font-medium",
			children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "tabular-nums text-muted",
				children: display
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "range",
			min,
			max,
			step,
			value,
			disabled,
			onChange: (event) => onChange(Number(event.target.value)),
			className: "mt-2 h-11 w-full accent-accent disabled:opacity-40"
		})]
	});
}
function VoiceRow({ name, meta, source, selected, onSelect, onSample }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: selected ? "flex items-stretch gap-2 rounded-xl border border-accent bg-surface p-2" : "flex items-stretch gap-2 rounded-xl border border-line p-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			role: "option",
			"aria-selected": selected,
			onClick: onSelect,
			className: "flex min-w-0 flex-1 items-center gap-3 text-left",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "flex size-11 shrink-0 items-center justify-center rounded-full bg-bg text-accent",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(source === "dispositivo" ? MonitorSmartphone : Waves, {
					className: "size-4",
					"aria-hidden": "true"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block truncate text-sm font-medium text-fg",
					children: name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block truncate text-xs text-muted",
					children: meta
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: onSample,
			"aria-label": `Prova ${name}`,
			className: "inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted hover:text-fg",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
				className: "size-4",
				"aria-hidden": "true"
			})
		})]
	});
}
var LEVELS = [
	"h-1",
	"h-2",
	"h-3",
	"h-4",
	"h-6",
	"h-8",
	"h-10",
	"h-12",
	"h-14",
	"h-16"
];
var IDLE_PEAKS = [
	.2,
	.35,
	.55,
	.3,
	.7,
	.45,
	.85,
	.4,
	.6,
	.25,
	.5,
	.75,
	.35,
	.9,
	.4,
	.55,
	.2,
	.65,
	.3,
	.5,
	.8,
	.35,
	.6,
	.25,
	.45,
	.7,
	.3,
	.55
];
function barClass(peak) {
	return LEVELS[Math.min(LEVELS.length - 1, Math.round(peak * (LEVELS.length - 1)))] ?? "h-2";
}
function Waveform({ peaks, playhead, active }) {
	const data = peaks.length > 0 ? peaks : IDLE_PEAKS;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-4 flex h-20 items-center gap-1",
		role: "img",
		"aria-label": peaks.length > 0 ? "Forma d'onda della lettura" : "In attesa dell'audio",
		children: data.map((peak, index) => {
			const played = active && peaks.length > 0 && index / data.length <= playhead;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `min-w-0 flex-1 rounded-full ${barClass(peak)} ${played ? "bg-accent" : "bg-line"}` }, index);
		})
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Studio, {});
}
//#endregion
export { Home as component };
