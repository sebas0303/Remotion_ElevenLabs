import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const ENV_PATH = path.join(ROOT, ".env");
const PUBLIC_VOZ_DIR = path.join(ROOT, "public", "voz");
const CACHE_PATH = path.join(PUBLIC_VOZ_DIR, ".cache.json");
const SYNC_OUT_PATH = path.join(ROOT, "src", "voz-sync.ts");
const NARRACION_OUT_PATH = path.join(ROOT, "narracion.txt");

// Voz pre-made masculina de respaldo si no hay voz personalizada en la cuenta
const FALLBACK_PREMADE_VOICE_ID = "onwK4e9ZLuTAKqWW03F9"; // Daniel
const FALLBACK_PREMADE_VOICE_NAME = "Daniel (premade)";

/* -------------------------------------------------------------------------- */
/* 1. Cargar .env al entorno ANTES de instanciar ElevenLabsClient             */
/*    (Nunca imprimir ni exponer ELEVENLABS_API_KEY)                          */
/* -------------------------------------------------------------------------- */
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

/* -------------------------------------------------------------------------- */
/* 2. Importar src/guion.ts en memoria usando esbuild                         */
/* -------------------------------------------------------------------------- */
async function loadGuion() {
  const result = await build({
    entryPoints: [path.join(ROOT, "src", "guion.ts")],
    bundle: true,
    write: false,
    format: "esm",
    platform: "node",
  });
  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code).toString("base64")}`;
  return import(dataUrl);
}

/* -------------------------------------------------------------------------- */
/* 3. Convertir alignment de caracteres del SDK a palabras con timestamps     */
/*    Filtra etiquetas actorales [chuckles], [sighs], etc. sin perder sync    */
/* -------------------------------------------------------------------------- */
function stripAudioTags(str) {
  return String(str || "")
    .replace(/\[[^\]]*\]\s*/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function alignmentToWords(alignment, fallbackText) {
  const cleanFallback = stripAudioTags(fallbackText);

  if (
    !alignment ||
    !Array.isArray(alignment.characters) ||
    alignment.characters.length === 0
  ) {
    return {
      words: [],
      endSec: Math.max(2, cleanFallback.split(/\s+/).length * 0.38),
    };
  }

  const chars = alignment.characters;
  const starts =
    alignment.characterStartTimesSeconds ||
    alignment.character_start_times_seconds ||
    [];
  const ends =
    alignment.characterEndTimesSeconds ||
    alignment.character_end_times_seconds ||
    [];

  const words = [];
  let currentWord = "";
  let wordStart = 0;
  let wordEnd = 0;
  let maxEnd = 0;
  let insideBracket = false;

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const s = Number(starts[i] ?? maxEnd);
    const e = Number(ends[i] ?? s);
    if (e > maxEnd) maxEnd = e;

    if (ch === "[") {
      if (currentWord.length > 0) {
        words.push({
          word: currentWord,
          startSec: Number(wordStart.toFixed(3)),
          endSec: Number(wordEnd.toFixed(3)),
        });
        currentWord = "";
      }
      insideBracket = true;
      continue;
    }

    if (insideBracket) {
      if (ch === "]") {
        insideBracket = false;
      }
      continue;
    }

    if (/\s/.test(ch)) {
      if (currentWord.length > 0) {
        words.push({
          word: currentWord,
          startSec: Number(wordStart.toFixed(3)),
          endSec: Number(wordEnd.toFixed(3)),
        });
        currentWord = "";
      }
    } else {
      if (currentWord.length === 0) {
        wordStart = s;
      }
      currentWord += ch;
      wordEnd = e;
    }
  }

  if (currentWord.length > 0) {
    words.push({
      word: currentWord,
      startSec: Number(wordStart.toFixed(3)),
      endSec: Number(wordEnd.toFixed(3)),
    });
  }

  // Filtro defensivo por si algún token residual contiene corchetes
  const cleanWords = words
    .map((w) => ({
      ...w,
      word: w.word.replace(/\[[^\]]*\]/g, "").trim(),
    }))
    .filter((w) => w.word.length > 0);

  return { words: cleanWords, endSec: maxEnd };
}

/* -------------------------------------------------------------------------- */
/* 4. Resolver la voz de Marcos (My Voices -> Voice Library -> Premade)       */
/* -------------------------------------------------------------------------- */
async function resolveMarcosVoice(client, onlyList = false) {
  const allRes = await client.voices.getAll();
  const voices = allRes.voices || [];

  if (onlyList) {
    console.log("\n=== VOCES EN TU CUENTA DE ELEVENLABS ===");
    for (const v of voices) {
      const id = v.voiceId || v.voice_id;
      console.log(`- ${v.name}  |  VOICE_ID: ${id}  (${v.category || "premade"})`);
    }
  }

  // 1) Buscar si Marcos ya está en My Voices
  const marcosOwned = voices.find((v) => /\bmarcos?\b/i.test(v.name || ""));
  if (!onlyList && marcosOwned) {
    const id = marcosOwned.voiceId || marcosOwned.voice_id;
    console.log(`✓ Voz encontrada en tu cuenta: "${marcosOwned.name}" (${id})`);
    return {
      voiceId: id,
      voiceName: marcosOwned.name,
      isPremade: marcosOwned.category === "premade",
    };
  }

  // 2) Buscar la voz popular de Marcos / Marco en Voice Library (español)
  try {
    const shared = await client.voices.getShared({
      search: "Marcos",
      language: "es",
      pageSize: 20,
    });
    const sharedMarco = await client.voices.getShared({
      search: "Marco",
      language: "es",
      pageSize: 20,
    });
    const combinedMap = new Map();
    for (const v of [...(shared.voices || []), ...(sharedMarco.voices || [])]) {
      const id = v.voiceId || v.voice_id;
      if (id && /\bmarcos?\b/i.test(v.name || "")) {
        combinedMap.set(id, v);
      }
    }
    const sharedVoices = [...combinedMap.values()].sort(
      (a, b) =>
        (b.clonedByCount || b.cloned_by_count || 0) -
        (a.clonedByCount || a.cloned_by_count || 0)
    );

    if (onlyList && sharedVoices.length > 0) {
      console.log("\n=== VOCES 'MARCOS / MARCO' MÁS POPULARES EN ESPAÑOL ===");
      for (const sv of sharedVoices.slice(0, 10)) {
        const id = sv.voiceId || sv.voice_id;
        const clones = sv.clonedByCount || sv.cloned_by_count || 0;
        console.log(
          `- [${clones} usos] ${sv.name} (${sv.accent || "es"})  |  VOICE_ID: ${id}  |  ${(sv.description || "").slice(0, 65)}`
        );
      }
      return null;
    }

    if (!onlyList && sharedVoices.length > 0) {
      const topMarcos = sharedVoices[0];
      const sharedId = topMarcos.voiceId || topMarcos.voice_id;
      const publicOwnerId = topMarcos.publicOwnerId || topMarcos.public_owner_id;

      if (publicOwnerId && sharedId) {
        try {
          await client.voices.share(publicOwnerId, sharedId, {
            newName: topMarcos.name || "Marcos",
          });
          console.log(
            `✓ Voz "${topMarcos.name}" agregada desde Voice Library (${sharedId})`
          );
        } catch {
          // Si ya estaba agregada, usamos su voiceId directo
        }
      }

      if (sharedId) {
        console.log(
          `✓ Seleccionada voz popular de Voice Library: "${topMarcos.name}" (${sharedId})`
        );
        return { voiceId: sharedId, voiceName: topMarcos.name, isPremade: false };
      }
    }
  } catch {
    // Continuar al respaldo premade si getShared falla
  }

  if (onlyList) return null;

  const premade =
    voices.find((v) => (v.voiceId || v.voice_id) === FALLBACK_PREMADE_VOICE_ID) ||
    voices.find((v) => v.category === "premade");

  const fallbackId = premade
    ? premade.voiceId || premade.voice_id
    : FALLBACK_PREMADE_VOICE_ID;
  const fallbackName = premade ? premade.name : FALLBACK_PREMADE_VOICE_NAME;

  console.log(
    `ℹ️ No se encontró 'Marcos' en la cuenta; usando voz pre-made "${fallbackName}" (${fallbackId}).`
  );
  return { voiceId: fallbackId, voiceName: fallbackName, isPremade: true };
}

/* -------------------------------------------------------------------------- */
/* 5. Construir parámetros de TTS conversacional (eleven_v4 con Audio Tags)   */
/* -------------------------------------------------------------------------- */
function buildTtsRequest({
  modelId,
  text,
  previousText,
  nextText,
  previousRequestIds,
  speed,
  outputFormat = "mp3_44100_192",
}) {
  const isV4 = modelId.startsWith("eleven_v4");
  const supportsAudioTags = isV4 || modelId.startsWith("eleven_v3");
  const isMultilingualV2 = modelId === "eleven_multilingual_v2";

  // Si se usa un modelo antiguo (v2), limpiamos [tags] para que no los lea literalmente
  const preparedText = supportsAudioTags ? text : stripAudioTags(text);
  const preparedPrev = previousText ? stripAudioTags(previousText) : "";
  const preparedNext = nextText ? stripAudioTags(nextText) : "";

  // Stability 0.34 aporta inflexiones reales y expresivas de charla espontánea
  const voiceSettings = isV4
    ? {
        stability: 0.34,
        similarityBoost: 0.74,
      }
    : {
        stability: 0.34,
        similarityBoost: 0.76,
        style: 0.35,
        useSpeakerBoost: true,
        ...(speed && !Number.isNaN(Number(speed))
          ? { speed: Number(speed) }
          : {}),
      };

  const hasPrevIds =
    Array.isArray(previousRequestIds) && previousRequestIds.length > 0;

  return {
    text: preparedText,
    modelId,
    outputFormat,
    applyTextNormalization: "on",
    ...(isMultilingualV2 ? {} : { languageCode: "es" }),
    ...(hasPrevIds
      ? { previousRequestIds: previousRequestIds.slice(-3) }
      : preparedPrev
      ? { previousText: preparedPrev }
      : {}),
    ...(preparedNext ? { nextText: preparedNext } : {}),
    voiceSettings,
  };
}

/* -------------------------------------------------------------------------- */
/* 6. Generar un bloque de audio + timestamps con costura acústica real       */
/* -------------------------------------------------------------------------- */
async function generateBlock({
  client,
  voiceId,
  modelId,
  speed,
  slug,
  text,
  previousText,
  nextText,
  previousRequestIds,
  pauseAfterSec,
  cache,
  force,
}) {
  const hash = crypto
    .createHash("sha256")
    .update(
      JSON.stringify({
        v: "expressive-v4-1",
        voiceId,
        modelId,
        speed: modelId.startsWith("eleven_v4") ? "" : speed,
        text,
        previousText,
        nextText,
        pauseAfterSec,
      })
    )
    .digest("hex")
    .slice(0, 16);

  const fileName = `${slug}.mp3`;
  const diskPath = path.join(PUBLIC_VOZ_DIR, fileName);
  const publicRelPath = `voz/${fileName}`;

  if (!force && cache[slug]?.hash === hash && fs.existsSync(diskPath)) {
    console.log(`  [caché] ${slug} -> ${cache[slug].durationSec}s (sin cambios)`);
    return {
      blockSync: cache[slug].blockSync,
      requestId: cache[slug].requestId || null,
    };
  }

  console.log(`  [SDK]   Generando ${slug}: "${text.slice(0, 62)}..."`);

  let payload;
  let requestId = null;

  try {
    const reqBody = buildTtsRequest({
      modelId,
      text,
      previousText,
      nextText,
      previousRequestIds,
      speed,
      outputFormat: "mp3_44100_192",
    });
    const rawRes = await client.textToSpeech
      .convertWithTimestamps(voiceId, reqBody)
      .withRawResponse();
    payload = rawRes.data;
    requestId = rawRes.rawResponse?.headers?.get?.("request-id") || null;
  } catch (err) {
    const msg = String(err?.message || err);
    if (
      msg.includes("output_format") ||
      msg.includes("192") ||
      msg.includes("previous_request_ids")
    ) {
      const fallbackBody = buildTtsRequest({
        modelId,
        text,
        previousText,
        nextText,
        previousRequestIds: [],
        speed,
        outputFormat: "mp3_44100_128",
      });
      payload = await client.textToSpeech.convertWithTimestamps(
        voiceId,
        fallbackBody
      );
    } else {
      throw err;
    }
  }

  const audioBase64 = payload.audioBase64 || payload.audio_base64;
  const audioBuffer = Buffer.from(audioBase64, "base64");
  fs.writeFileSync(diskPath, audioBuffer);

  const alignment =
    payload.alignment ||
    payload.normalizedAlignment ||
    payload.normalized_alignment;
  const { words, endSec } = alignmentToWords(alignment, text);
  const durationSec = Number(Math.max(1.2, endSec + pauseAfterSec).toFixed(3));

  const blockSync = {
    audioFile: publicRelPath,
    durationSec,
    words,
  };

  cache[slug] = {
    hash,
    durationSec,
    requestId,
    blockSync,
  };

  console.log(
    `          ✓ Guardado public/${publicRelPath} (${durationSec}s, ${words.length} palabras sincronizadas)`
  );
  return { blockSync, requestId };
}

/* -------------------------------------------------------------------------- */
/* 7. Ejecución principal                                                     */
/* -------------------------------------------------------------------------- */
async function main() {
  loadDotEnv();

  const args = process.argv.slice(2);
  const onlyListVoices = args.includes("--voces");
  const force = args.includes("--force");

  if (!process.env.ELEVENLABS_API_KEY) {
    console.error(
      "\n❌ ELEVENLABS_API_KEY no está definida en el entorno ni en .env.\n" +
        "Ejecuta: npx.cmd -y @elevenlabs/cli@latest onboard init\n"
    );
    process.exit(1);
  }

  const client = new ElevenLabsClient();

  if (onlyListVoices) {
    try {
      const sub = await client.user.subscription.get();
      console.log(
        `\n=== PLAN ACTUAL DE ELEVENLABS: ${sub.tier} (status: ${sub.status}, límite: ${sub.characterLimit} chars) ===`
      );
    } catch (e) {
      console.log("Info de suscripción no disponible:", e.message);
    }
    await resolveMarcosVoice(client, true);
    return;
  }

  const voiceArg = args.find((a) => a.startsWith("--voice="));
  let envVoiceId = voiceArg
    ? voiceArg.split("=")[1].trim()
    : (process.env.ELEVENLABS_VOICE_ID || "").trim();
  if (envVoiceId === "id_de_la_voz_de_marcos") {
    envVoiceId = "";
  }

  let voiceId = envVoiceId;
  let voiceName = "Marcos";

  if (!voiceId) {
    const resolved = await resolveMarcosVoice(client, false);
    voiceId = resolved.voiceId;
    voiceName = resolved.voiceName;
  }

  const modelArg = args.find((a) => a.startsWith("--model="));
  const rawModel = modelArg
    ? modelArg.split("=")[1].trim()
    : (process.env.ELEVENLABS_MODEL_ID || "").trim();
  const modelId = rawModel || "eleven_v4";
  const speed = (process.env.ELEVENLABS_SPEED || "").trim();

  const guion = await loadGuion();
  const { gancho, urgencia, requisitos, cierre } = guion;

  fs.mkdirSync(PUBLIC_VOZ_DIR, { recursive: true });
  let cache = {};
  if (fs.existsSync(CACHE_PATH)) {
    try {
      cache = JSON.parse(fs.readFileSync(CACHE_PATH, "utf8"));
    } catch {
      cache = {};
    }
  }

  // Pausas cortas y orgánicas (0.14s–0.24s) para fluidez conversacional continua
  const items = [
    { key: "gancho", slug: "00-gancho", text: gancho.texto, pause: 0.22 },
    { key: "urgencia", slug: "01-urgencia", text: urgencia.texto, pause: 0.22 },
    ...requisitos.map((r, i) => ({
      key: `req-${i}`,
      reqIndex: i,
      slug: `${String(i + 2).padStart(2, "0")}-req-${i + 1}`,
      text: r.texto,
      pause: 0.15,
    })),
    {
      key: "cierre",
      slug: `${String(requisitos.length + 2).padStart(2, "0")}-cierre`,
      text: cierre.texto,
      pause: 0.32,
    },
  ];

  // Guardar narración limpia y con etiquetas como referencia
  const narracionTxt = items.map((it) => it.text).join("\n\n") + "\n";
  fs.writeFileSync(NARRACION_OUT_PATH, narracionTxt, "utf8");

  console.log(
    `\n🎙️ Generando locución expresiva con @elevenlabs/elevenlabs-js (modelo: ${modelId}, stability: 0.34, mp3_44100_192, voz: ${voiceName} [${voiceId}])...\n`
  );

  const results = {};
  const reqResults = [];
  const recentRequestIds = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const previousText = i > 0 ? items[i - 1].text : "";
    const nextText = i < items.length - 1 ? items[i + 1].text : "";

    let genResult;
    try {
      genResult = await generateBlock({
        client,
        voiceId,
        modelId,
        speed,
        slug: item.slug,
        text: item.text,
        previousText,
        nextText,
        previousRequestIds: recentRequestIds,
        pauseAfterSec: item.pause,
        cache,
        force,
      });
    } catch (err) {
      const msg = String(err?.message || err);
      if (
        (msg.includes("402") || msg.includes("paid_plan_required")) &&
        voiceId !== FALLBACK_PREMADE_VOICE_ID
      ) {
        console.warn(
          `\n⚠️ Cambiando automáticamente a la voz masculina pre-made "${FALLBACK_PREMADE_VOICE_NAME}" (${FALLBACK_PREMADE_VOICE_ID})...\n`
        );
        voiceId = FALLBACK_PREMADE_VOICE_ID;
        voiceName = FALLBACK_PREMADE_VOICE_NAME;
        genResult = await generateBlock({
          client,
          voiceId,
          modelId,
          speed,
          slug: item.slug,
          text: item.text,
          previousText,
          nextText,
          previousRequestIds: recentRequestIds,
          pauseAfterSec: item.pause,
          cache,
          force,
        });
      } else {
        throw err;
      }
    }

    if (genResult.requestId) {
      recentRequestIds.push(genResult.requestId);
    }

    if (typeof item.reqIndex === "number") {
      reqResults[item.reqIndex] = genResult.blockSync;
    } else {
      results[item.key] = genResult.blockSync;
    }

    fs.writeFileSync(CACHE_PATH, JSON.stringify(cache, null, 2), "utf8");
  }

  const syncData = {
    voiceName,
    voiceId,
    generatedAt: new Date().toISOString(),
    gancho: results.gancho,
    urgencia: results.urgencia,
    requisitos: reqResults,
    cierre: results.cierre,
  };

  const tsOutput = `// Generado automáticamente por scripts/generar-voz.mjs — NO EDITAR A MANO
export type WordTiming = {
  word: string;
  startSec: number;
  endSec: number;
};

export type BlockSync = {
  audioFile: string;
  durationSec: number;
  words: WordTiming[];
};

export type VozSyncData = {
  voiceName?: string;
  voiceId: string;
  generatedAt: string;
  gancho: BlockSync;
  urgencia: BlockSync;
  requisitos: BlockSync[];
  cierre: BlockSync;
};

export const VOZ_SYNC: VozSyncData | null = ${JSON.stringify(syncData, null, 2)};
`;

  fs.writeFileSync(SYNC_OUT_PATH, tsOutput, "utf8");

  const totalSec =
    syncData.gancho.durationSec +
    syncData.urgencia.durationSec +
    syncData.requisitos.reduce((s, r) => s + r.durationSec, 0) +
    syncData.cierre.durationSec;

  console.log(
    `\n✅ ¡Sincronización completada con "${voiceName}"! Duración total exacta: ${totalSec.toFixed(1)}s`
  );
  console.log(`   Datos de tiempos escritos en: src/voz-sync.ts`);
}

main().catch((err) => {
  console.error("\n❌ Error generando locución:", err.message || err);
  process.exit(1);
});
