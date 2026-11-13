export function encodeWav(samples: Float32Array, sampleRate: number): Blob {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const write = (offset: number, text: string) => {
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
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  return new Blob([buffer], { type: "audio/wav" });
}

export function concatPcm(chunks: Float32Array[], sampleRate: number, gapSec = 0.06): Float32Array {
  const gap = Math.floor(gapSec * sampleRate);
  const total =
    chunks.reduce((n, c) => n + c.length, 0) + gap * Math.max(0, chunks.length - 1);
  const out = new Float32Array(total);
  let offset = 0;
  chunks.forEach((chunk, index) => {
    out.set(chunk, offset);
    offset += chunk.length;
    if (index < chunks.length - 1) offset += gap;
  });
  return out;
}

export function waveformPeaks(samples: Float32Array, bars = 88): number[] {
  if (samples.length === 0) return [];
  const peaks = new Array<number>(bars).fill(0);
  const step = Math.max(1, Math.floor(samples.length / bars));
  for (let i = 0; i < bars; i++) {
    const start = i * step;
    const end = Math.min(samples.length, start + step);
    let max = 0;
    for (let j = start; j < end; j++) max = Math.max(max, Math.abs(samples[j] ?? 0));
    peaks[i] = max;
  }
  const top = Math.max(...peaks, 0.01);
  return peaks.map((value) => value / top);
}

export function splitForSpeech(text: string, max = 240): string[] {
  const pieces = text.match(/[^.!?\n]+[.!?]?|\n+/g) ?? [text];
  const out: string[] = [];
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
    } else {
      buf = next;
    }
  }
  if (buf) out.push(buf);
  return out.length > 0 ? out : [text.trim()].filter(Boolean);
}
