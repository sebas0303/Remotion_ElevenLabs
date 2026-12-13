import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const ENV_PATH = path.join(ROOT, ".env");
const AUDIO_DIR = path.join(ROOT, "public", "audio");
const ASSETS_TS_PATH = path.join(ROOT, "src", "audio-assets.ts");

function loadDotEnv() {
  if (!fs.existsSync(ENV_PATH)) return;
  const lines = fs.readFileSync(ENV_PATH, "utf8").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

async function streamOrResponseToBuffer(res) {
  if (!res) throw new Error("Respuesta vacía");
  if (Buffer.isBuffer(res)) return res;
  if (res instanceof Uint8Array) return Buffer.from(res);
  if (res.data) return streamOrResponseToBuffer(res.data);
  if (typeof res.audioBase64 === "string") {
    return Buffer.from(res.audioBase64, "base64");
  }
  if (typeof res.audio_base64 === "string") {
    return Buffer.from(res.audio_base64, "base64");
  }
  if (typeof res.arrayBuffer === "function") {
    const ab = await res.arrayBuffer();
    return Buffer.from(ab);
  }
  if (typeof res.getReader === "function") {
    const reader = res.getReader();
    const chunks = [];
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) chunks.push(Buffer.from(value));
    }
    return Buffer.concat(chunks);
  }
  if (Symbol.asyncIterator in Object(res)) {
    const chunks = [];
    for await (const chunk of res) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    return Buffer.concat(chunks);
  }
  throw new Error("Formato de audio desconocido devuelto por el SDK");
}

/* -------------------------------------------------------------------------- */
/* Respaldo procedural estéreo 44.1kHz 16-bit WAV (cálido y limpio)           */
/* -------------------------------------------------------------------------- */
function encodeStereoWav(left, right, sampleRate = 44100) {
  const numSamples = left.length;
  const dataSize = numSamples * 4;
  const buf = Buffer.alloc(44 + dataSize);

  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(2, 22); // Stereo
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < numSamples; i++) {
    const l = Math.max(-1, Math.min(1, left[i]));
    const r = Math.max(-1, Math.min(1, right[i]));
    buf.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(r * 32767), 44 + i * 4 + 2);
  }
  return buf;
}

function synthChillAmbientLoopWav(durationSec = 32, sr = 44100) {
  const n = Math.floor(durationSec * sr);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  // Progresión cálida lo-fi chill (8s por acorde = 32s loop exacto): Am9 -> Fmaj9 -> Cmaj9 -> G6
  const chords = [
    [110.0, 220.0, 261.63, 329.63, 392.0, 493.88],
    [87.31, 174.61, 220.0, 261.63, 329.63, 392.0],
    [130.81, 196.0, 246.94, 293.66, 329.63, 392.0],
    [98.0, 196.0, 246.94, 293.66, 329.63, 440.0],
  ];
  const chordLen = durationSec / chords.length;
  const beatDur = 0.5; // 120 BPM suave

  let lpL = 0;
  let lpR = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const cIdx = Math.min(chords.length - 1, Math.floor(t / chordLen));
    const localT = t - cIdx * chordLen;
    const env =
      Math.min(1, localT / 0.8) *
      Math.min(1, (chordLen - localT) / 0.8) *
      (0.85 + 0.15 * Math.sin(2 * Math.PI * 0.25 * t));

    const freqs = chords[cIdx];
    let padL = 0;
    let padR = 0;
    for (let k = 0; k < freqs.length; k++) {
      const f = freqs[k];
      const detune = 1 + (k % 2 === 0 ? 0.0018 : -0.0018);
      const amp = k === 0 ? 0.26 : 0.13 / Math.sqrt(k);
      padL += amp * Math.sin(2 * Math.PI * f * t + k * 0.4);
      padR += amp * Math.sin(2 * Math.PI * f * detune * t + k * 0.7);
    }

    // Pulso sub-kick aterciopelado cada 2 tiempos
    const beatPos = t % (beatDur * 2);
    const kickEnv = Math.exp(-beatPos * 14);
    const kickFreq = 54 + 48 * Math.exp(-beatPos * 28);
    const kick = 0.2 * kickEnv * Math.sin(2 * Math.PI * kickFreq * beatPos);

    // Pulso shaker muy sutil a contratiempo
    const hatPos = (t + beatDur) % (beatDur * 2);
    const hatEnv = Math.exp(-hatPos * 45);
    const noise = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const hat = 0.025 * hatEnv * noise;

    const rawL = padL * env + kick + hat;
    const rawR = padR * env + kick + hat * 0.9;

    // Filtro pasa-bajos cálido para no competir jamás con las frecuencias de la voz
    lpL += 0.08 * (rawL - lpL);
    lpR += 0.08 * (rawR - lpR);

    L[i] = lpL * 0.75;
    R[i] = lpR * 0.75;
  }
  return encodeStereoWav(L, R, sr);
}

function synthSfxWav(kind, sr = 44100) {
  const dur = kind === "impact" ? 0.85 : kind === "whoosh" ? 0.55 : 0.35;
  const n = Math.floor(dur * sr);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  let state = 1337;
  const rand = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 2147483648 - 1;
  };

  let bpL = 0;
  let bpR = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const p = t / dur;

    if (kind === "whoosh") {
      // Barrido aerodinámico estéreo con punch grave suave
      const env = Math.sin(Math.PI * Math.pow(p, 0.75)) ** 1.6;
      const pan = 0.25 + 0.5 * p;
      const alpha = 0.04 + 0.28 * Math.sin(Math.PI * p);
      bpL += alpha * (rand() - bpL);
      bpR += alpha * (rand() - bpR);
      const sub = 0.35 * Math.sin(2 * Math.PI * (150 - 95 * p) * t) * env;
      L[i] = (bpL * 0.7 * (1 - pan * 0.4) + sub) * env * 0.85;
      R[i] = (bpR * 0.7 * (0.6 + pan * 0.4) + sub) * env * 0.85;
    } else if (kind === "step") {
      // Pop cristalino tipo UI moderna (dos armónicos rápidos)
      const env = Math.exp(-t * 24);
      const f = 520 + 260 * Math.exp(-t * 40);
      const sig =
        (0.65 * Math.sin(2 * Math.PI * f * t) +
          0.35 * Math.sin(2 * Math.PI * f * 1.5 * t)) *
        env;
      L[i] = sig * 0.7;
      R[i] = sig * 0.7;
    } else if (kind === "stamp") {
      // Golpe táctil de sello con transiente seco
      const env = Math.exp(-t * 22);
      const f = 190 * Math.exp(-t * 14) + 58;
      const thud = 0.75 * Math.sin(2 * Math.PI * f * t) * env;
      const click = 0.35 * rand() * Math.exp(-t * 85);
      L[i] = (thud + click) * 0.8;
      R[i] = (thud + click * 0.9) * 0.8;
    } else {
      // Impact: sub-boom cinematográfico limpio con destello armónico
      const env = Math.exp(-t * 5.5);
      const f = 95 * Math.exp(-t * 8) + 42;
      const boom = 0.7 * Math.sin(2 * Math.PI * f * t) * env;
      const shimmer =
        0.18 *
        (Math.sin(2 * Math.PI * 523.25 * t) +
          Math.sin(2 * Math.PI * 659.25 * t)) *
        Math.exp(-t * 9);
      L[i] = (boom + shimmer) * 0.8;
      R[i] = (boom + shimmer * 0.95) * 0.8;
    }
  }
  return encodeStereoWav(L, R, sr);
}

async function main() {
  loadDotEnv();
  const force = process.argv.includes("--force");
  fs.mkdirSync(AUDIO_DIR, { recursive: true });

  const client = process.env.ELEVENLABS_API_KEY
    ? new ElevenLabsClient()
    : null;

  const assets = {
    bgm: null,
    whoosh: null,
    step: null,
    impact: null,
    stamp: null,
  };

  /* 1. Música de fondo suave */
  const bgmMp3 = path.join(AUDIO_DIR, "bgm.mp3");
  const bgmWav = path.join(AUDIO_DIR, "bgm.wav");

  if (!force && fs.existsSync(bgmMp3)) {
    console.log("  [caché] audio/bgm.mp3");
    assets.bgm = "audio/bgm.mp3";
  } else if (!force && fs.existsSync(bgmWav)) {
    console.log("  [caché] audio/bgm.wav");
    assets.bgm = "audio/bgm.wav";
  } else {
    let generatedMp3 = false;
    if (client) {
      try {
        console.log("  [SDK]   Componiendo música instrumental suave con ElevenLabs Music...");
        const trackStream = await client.music.compose({
          prompt:
            "Warm subtle modern chill lo-fi ambient electronic instrumental beat, soft Rhodes electric piano chords, gentle sub bass, relaxed pulse, minimalist clean background music bed for spoken voiceover, no vocals",
          musicLengthMs: 65000,
          forceInstrumental: true,
        });
        const buf = await streamOrResponseToBuffer(trackStream);
        if (buf.length > 1024) {
          fs.writeFileSync(bgmMp3, buf);
          assets.bgm = "audio/bgm.mp3";
          generatedMp3 = true;
          console.log(`          ✓ Guardado public/audio/bgm.mp3 (${(buf.length / 1024).toFixed(0)} KB)`);
        }
      } catch (e) {
        console.log(`  ℹ️ ElevenLabs Music no disponible (${e.message || e}); probando ambient loop...`);
      }

      if (!generatedMp3) {
        try {
          const loopStream = await client.textToSoundEffects.convert({
            text: "Warm subtle chill lo-fi electric piano chord progression loop, soft mellow ambient instrumental background music bed, clean and relaxing",
            durationSeconds: 18,
            promptInfluence: 0.45,
          });
          const buf = await streamOrResponseToBuffer(loopStream);
          if (buf.length > 1024) {
            fs.writeFileSync(bgmMp3, buf);
            assets.bgm = "audio/bgm.mp3";
            generatedMp3 = true;
            console.log(`          ✓ Guardado public/audio/bgm.mp3 (${(buf.length / 1024).toFixed(0)} KB)`);
          }
        } catch (e) {
          console.log(`  ℹ️ Respaldo a sintetizador ambient estéreo local (${e.message || e})`);
        }
      }
    }

    if (!generatedMp3) {
      const wavBuf = synthChillAmbientLoopWav(32);
      fs.writeFileSync(bgmWav, wavBuf);
      assets.bgm = "audio/bgm.wav";
      console.log(`          ✓ Guardado public/audio/bgm.wav (loop estéreo cálido 32s)`);
    }
  }

  /* 2. Efectos de sonido de transición y acentos visuales */
  const sfxDefs = [
    {
      key: "whoosh",
      slug: "sfx-whoosh",
      durationSeconds: 0.8,
      prompt:
        "Clean modern motion graphics whoosh swipe transition, crisp airy swoosh with subtle warm low punch",
    },
    {
      key: "step",
      slug: "sfx-step",
      durationSeconds: 0.5,
      prompt:
        "Subtle clean modern UI pop click transition sound, soft glassy tactile tick",
    },
    {
      key: "impact",
      slug: "sfx-impact",
      durationSeconds: 1.0,
      prompt:
        "Clean modern cinematic sub bass drop impact hit with subtle warm sparkle for graphic reveal",
    },
    {
      key: "stamp",
      slug: "sfx-stamp",
      durationSeconds: 0.5,
      prompt:
        "Crisp modern rubber stamp thud pop accent, clean punchy short graphic hit",
    },
  ];

  for (const def of sfxDefs) {
    const mp3Path = path.join(AUDIO_DIR, `${def.slug}.mp3`);
    const wavPath = path.join(AUDIO_DIR, `${def.slug}.wav`);

    if (!force && fs.existsSync(mp3Path)) {
      console.log(`  [caché] audio/${def.slug}.mp3`);
      assets[def.key] = `audio/${def.slug}.mp3`;
      continue;
    }
    if (!force && fs.existsSync(wavPath)) {
      console.log(`  [caché] audio/${def.slug}.wav`);
      assets[def.key] = `audio/${def.slug}.wav`;
      continue;
    }

    let ok = false;
    if (client) {
      try {
        console.log(`  [SDK]   Generando SFX ${def.slug} con ElevenLabs Sound Effects...`);
        const sfxStream = await client.textToSoundEffects.convert({
          text: def.prompt,
          durationSeconds: def.durationSeconds,
          promptInfluence: 0.45,
        });
        const buf = await streamOrResponseToBuffer(sfxStream);
        if (buf.length > 512) {
          fs.writeFileSync(mp3Path, buf);
          assets[def.key] = `audio/${def.slug}.mp3`;
          ok = true;
          console.log(`          ✓ Guardado public/audio/${def.slug}.mp3`);
        }
      } catch (e) {
        console.log(`  ℹ️ Respaldo procedural para ${def.slug} (${e.message || e})`);
      }
    }

    if (!ok) {
      const wavBuf = synthSfxWav(def.key);
      fs.writeFileSync(wavPath, wavBuf);
      assets[def.key] = `audio/${def.slug}.wav`;
      console.log(`          ✓ Guardado public/audio/${def.slug}.wav`);
    }
  }

  const tsContent = `// Generado automáticamente por scripts/generar-sfx.mjs — NO EDITAR A MANO
export type AudioAssets = {
  bgm: string | null;
  whoosh: string | null;
  step: string | null;
  impact: string | null;
  stamp: string | null;
};

export const AUDIO_ASSETS: AudioAssets = ${JSON.stringify(assets, null, 2)};
`;

  fs.writeFileSync(ASSETS_TS_PATH, tsContent, "utf8");
  console.log("\n✅ Pistas de música y SFX listas en public/audio y registradas en src/audio-assets.ts");
}

main().catch((err) => {
  console.error("\n❌ Error generando SFX/música:", err.message || err);
  process.exit(1);
});
