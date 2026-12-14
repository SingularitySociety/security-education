import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { avatarAspect, compileTimeline, createTts, loadAvatar, render, toWav } from "avatarscript";
import type { TextToSpeech } from "avatarscript";
import { openKatarite, writeWav } from "yomiscript";
import {
  dramaDir,
  dramaManifestFileName,
  layoutDrama,
  type Drama,
  type DramaActor,
  type DramaEmotion,
  type DramaLayout,
  type DramaManifest,
} from "../src/drama.ts";
import { dramas, findDrama } from "../src/dramas/index.ts";
import { courseLanguage, type CourseLanguage } from "@security-education/course";
import { englishNarrator, speakEnglish } from "./english-voice.ts";
import { actorProviderFor, narratorEngineFor, parseDramaArgs, type DramaProvider } from "../src/dramaOptions.ts";
import { NARRATION_TEMPO } from "../src/voice.ts";
import { withTimeout } from "../src/withTimeout.ts";
import { createKotodama } from "./kotodama-tts.ts";
import { assertNoNodeDebug } from "../src/nodeDebug.ts";
import { probeDurationSeconds, runTool } from "./audioTools.ts";

const SAMPLE_RATE_HZ = 48000;
const AVATAR_HEIGHT_PX = 820;
const TTS_TIMEOUT_MS = 60_000;
const AVATAR_TIMEOUT_MS = 120_000;
const packageDir = fileURLToPath(new URL("../", import.meta.url));
const publicDir = path.join(packageDir, "public");
const ttsCacheDir = path.join(packageDir, ".drama-tts-cache");

type TtsProvider = DramaProvider;
type CharTime = { start: number; end: number };
/** Kotodama sends no character timing; AvatarScript then aligns the text to the audio itself. */
type ActorSpeech = { samples: Float32Array; sampleRate: number; timing?: CharTime[] };
type SpokenLine = { file: string; seconds: number };
type ActorLine = SpokenLine & { speech: ActorSpeech };
type Speak = (text: string, emotion: DramaEmotion, previousText: string | undefined) => Promise<ActorSpeech>;

const fromAvatarScript =
  (tts: TextToSpeech, provider: TtsProvider, lang: CourseLanguage): Speak =>
  async (text, emotion, previousText) =>
    withTimeout(tts.synthesize({ text, lang, emotion, previousText }), TTS_TIMEOUT_MS, `${provider} "${text}"`);

const speakerFor = (actor: DramaActor, provider: TtsProvider, lang: CourseLanguage): Speak => {
  switch (provider) {
    case "mock":
      return fromAvatarScript(createTts({ provider: "mock" }), provider, lang);
    case "elevenlabs": {
      const tts = createTts({ provider, voice: actor.voices.elevenlabs, cacheDir: ttsCacheDir });
      return fromAvatarScript(tts, provider, lang);
    }
    case "kotodama": {
      const speak = createKotodama(actor.voices.kotodama, ttsCacheDir);
      return async (text, emotion) => speak(text, emotion);
    }
  }
};

const actorOf = (drama: Drama, id: string): DramaActor => {
  const actor = drama.actors.find((candidate) => candidate.id === id);
  if (!actor) throw new Error(`${drama.courseId}: no actor "${id}"`);
  return actor;
};

const speakActorLines = async (drama: Drama, outDir: string, provider: TtsProvider): Promise<ActorLine[]> => {
  const lang = courseLanguage(drama.courseId);
  const engines = new Map(drama.actors.map((actor) => [actor.id, speakerFor(actor, provider, lang)]));
  const spoken: ActorLine[] = [];
  for (const [index, line] of drama.lines.entries()) {
    const engine = engines.get(actorOf(drama, line.speaker).id);
    if (!engine) throw new Error(`${drama.courseId}: no voice for "${line.speaker}"`);
    const speech = await engine(line.text, line.emotion, drama.lines[index - 1]?.text).then(
      (spoken) => spoken,
      (error: unknown) => {
        throw new Error(`${drama.courseId} line ${index} (${line.speaker}) failed: ${String(error)}`, { cause: error });
      },
    );
    const file = `line-${index}.wav`;
    await writeFile(path.join(outDir, file), toWav(speech));
    spoken.push({ file, seconds: speech.samples.length / speech.sampleRate, speech });
  }
  return spoken;
};

const slowDown = async (rawPath: string, wavPath: string): Promise<void> => {
  const filter = `atempo=${NARRATION_TEMPO}`;
  const args = ["-y", "-loglevel", "error", "-i", rawPath, "-filter:a", filter, "-ar", String(SAMPLE_RATE_HZ), wavPath];
  await runTool("ffmpeg", args);
};

const speakEnglishNarration = async (
  drama: Drama,
  narrator: TextToSpeech,
  outDir: string,
  workDir: string,
): Promise<SpokenLine[]> => {
  const spoken: SpokenLine[] = [];
  for (const [index, line] of drama.narration.entries()) {
    const context = `${drama.courseId} narrator line ${index}`;
    const speech = await speakEnglish(narrator, line.text, drama.narration[index - 1]?.text, context);
    const rawPath = path.join(workDir, `narration-${index}.raw.wav`);
    await writeFile(rawPath, toWav(speech));
    const file = `narration-${index}.wav`;
    const wavPath = path.join(outDir, file);
    await runTool("ffmpeg", ["-y", "-loglevel", "error", "-i", rawPath, "-ar", String(SAMPLE_RATE_HZ), wavPath]);
    spoken.push({ file, seconds: await probeDurationSeconds(wavPath) });
  }
  return spoken;
};

const speakNarration = async (
  drama: Drama,
  provider: TtsProvider,
  outDir: string,
  workDir: string,
): Promise<SpokenLine[]> => {
  const engine = narratorEngineFor(courseLanguage(drama.courseId), provider);
  if (engine === "mock") return speakEnglishNarration(drama, createTts({ provider: "mock" }), outDir, workDir);
  if (engine === "elevenlabs") return speakEnglishNarration(drama, englishNarrator(ttsCacheDir), outDir, workDir);
  const katarite = await openKatarite("kokoro");
  const spoken: SpokenLine[] = [];
  for (const [index, line] of drama.narration.entries()) {
    const rawPath = await writeWav(
      await katarite.speak(line.reading),
      path.join(workDir, `narration-${index}.raw.wav`),
    );
    const file = `narration-${index}.wav`;
    const wavPath = path.join(outDir, file);
    await slowDown(rawPath, wavPath);
    spoken.push({ file, seconds: await probeDurationSeconds(wavPath) });
  }
  return spoken;
};

type ActorScript = {
  segments: { text: string; audio: string; start: number; emotion: DramaEmotion }[];
  timingByText: Map<string, CharTime[] | undefined>;
};

const scriptFor = (drama: Drama, actor: DramaActor, lines: ActorLine[], layout: DramaLayout, outDir: string) => {
  const mine = drama.lines.flatMap((line, index) => (line.speaker === actor.id ? [{ line, index }] : []));
  const timingByText = new Map(mine.map(({ line, index }) => [line.text, lines[index]?.speech.timing]));
  if (timingByText.size !== mine.length) throw new Error(`${actor.id}: two lines with the same text`);
  const segments = mine.map(({ line, index }) => ({
    text: line.text,
    audio: path.join(outDir, lines[index]?.file ?? ""),
    start: layout.lines[index]?.startSeconds ?? 0,
    emotion: line.emotion,
  }));
  const script: ActorScript = { segments, timingByText };
  return script;
};

/** Passes provider timing only when every line has it; otherwise AvatarScript aligns from the audio. */
const compileActor = async ({ segments, timingByText }: ActorScript, durationSeconds: number, lang: CourseLanguage) => {
  const knownTiming = [...timingByText.values()].every((timing) => timing !== undefined);
  const timing = async (text: string) => timingByText.get(text) ?? [];
  const view = { background: "transparent" };
  return compileTimeline(segments, { lang, duration: durationSeconds, ...(knownTiming ? { timing } : {}), view });
};

const renderActor = async (
  drama: Drama,
  actor: DramaActor,
  lines: ActorLine[],
  layout: DramaLayout,
  outDir: string,
) => {
  const script = scriptFor(drama, actor, lines, layout, outDir);
  const { score, audio } = await compileActor(script, layout.durationSeconds, courseLanguage(drama.courseId));
  const voicePath = path.join(outDir, `${actor.id}.voice.wav`);
  await writeFile(voicePath, toWav(audio));
  const avatar = await withTimeout(loadAvatar(actor.avatarUrl), AVATAR_TIMEOUT_MS, `avatar ${actor.avatarUrl}`);
  const width = Math.round((AVATAR_HEIGHT_PX * avatarAspect(avatar.rig, 0)) / 2) * 2;
  const file = `${actor.id}.webm`;
  const out = path.join(outDir, file);
  await render({ avatar, score, audioPath: voicePath, audio: false, out, width, height: AVATAR_HEIGHT_PX, padTop: 0 });
  return file;
};

const manifestLines = (drama: Drama, layout: DramaLayout, actorLines: SpokenLine[], dir: string) =>
  drama.lines.flatMap((line, index) => {
    const span = layout.lines[index];
    const file = actorLines[index]?.file;
    return span && file ? [{ ...span, speaker: line.speaker, text: line.text, audio: `${dir}/${file}` }] : [];
  });

const manifestNarration = (drama: Drama, layout: DramaLayout, narration: SpokenLine[], dir: string) =>
  drama.narration.flatMap((line, index) => {
    const span = layout.narration[index];
    const file = narration[index]?.file;
    return span && file ? [{ ...span, text: line.text, audio: `${dir}/${file}` }] : [];
  });

const manifestOf = (
  drama: Drama,
  layout: DramaLayout,
  tracks: Record<string, string>,
  actorLines: SpokenLine[],
  narration: SpokenLine[],
): DramaManifest => {
  const dir = dramaDir(drama.courseId);
  return {
    durationSeconds: layout.durationSeconds,
    stopSeconds: layout.stopSeconds,
    tracks: Object.fromEntries(Object.entries(tracks).map(([id, file]) => [id, `${dir}/${file}`])),
    lines: manifestLines(drama, layout, actorLines, dir),
    narration: manifestNarration(drama, layout, narration, dir),
  };
};

const writeManifest = async (courseId: string, manifest: DramaManifest): Promise<void> => {
  await writeFile(path.join(publicDir, dramaManifestFileName(courseId)), `${JSON.stringify(manifest, null, 2)}\n`);
};

const makeDrama = async (drama: Drama, provider: TtsProvider, workDir: string): Promise<void> => {
  const outDir = path.join(publicDir, dramaDir(drama.courseId));
  await mkdir(outDir, { recursive: true });
  const actorLines = await speakActorLines(drama, outDir, provider);
  const narration = await speakNarration(drama, provider, outDir, workDir);
  const layout = layoutDrama(
    actorLines.map((line) => line.seconds),
    narration.map((line) => line.seconds),
    drama.channel,
  );
  const tracks: Record<string, string> = {};
  for (const actor of drama.actors) {
    tracks[actor.id] = await renderActor(drama, actor, actorLines, layout, outDir);
  }
  await writeManifest(drama.courseId, manifestOf(drama, layout, tracks, actorLines, narration));
  console.log(`${drama.courseId}: drama ${layout.durationSeconds.toFixed(1)}s (${provider})`);
};

// English dramas use paid voices, so they are made only when named; Kotodama speaks only Japanese.
const selectDramas = (requested: readonly string[]): Drama[] => {
  if (requested.length === 0) return [...dramas];
  const targets = requested.map((courseId) => findDrama(courseId));
  const unknown = requested.filter((_, index) => targets[index] === undefined);
  if (unknown.length > 0) throw new Error(`No drama for: ${unknown.join(", ")}`);
  return targets.filter((drama) => drama !== undefined);
};

const main = async (): Promise<void> => {
  assertNoNodeDebug(process.env.NODE_DEBUG);
  const { courseIds, provider } = parseDramaArgs(process.argv.slice(2));
  const targets = selectDramas(courseIds);
  const workDir = await mkdtemp(path.join(tmpdir(), "security-drama-"));
  try {
    for (const drama of targets) {
      await makeDrama(drama, actorProviderFor(courseLanguage(drama.courseId), provider), workDir);
    }
  } finally {
    await rm(workDir, { recursive: true, force: true });
  }
};

await main();
