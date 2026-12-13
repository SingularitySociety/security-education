import { execFile } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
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
  type VoiceProvider,
  type DramaManifest,
} from "../src/drama.ts";
import { dramas } from "../src/dramas/index.ts";
import { NARRATION_TEMPO } from "../src/voice.ts";
import { createKotodama } from "./kotodama-tts.ts";

const run = promisify(execFile);

const SAMPLE_RATE_HZ = 48000;
const AVATAR_HEIGHT_PX = 820;
const packageDir = fileURLToPath(new URL("../", import.meta.url));
const publicDir = path.join(packageDir, "public");
const ttsCacheDir = path.join(packageDir, ".drama-tts-cache");

type TtsProvider = VoiceProvider | "mock";
type CharTime = { start: number; end: number };
/** Kotodama sends no character timing; AvatarScript then aligns the text to the audio itself. */
type ActorSpeech = { samples: Float32Array; sampleRate: number; timing?: CharTime[] };
type SpokenLine = { file: string; seconds: number };
type ActorLine = SpokenLine & { speech: ActorSpeech };
type Speak = (text: string, emotion: DramaEmotion, previousText: string | undefined) => Promise<ActorSpeech>;

const runTool = async (command: string, args: string[]): Promise<string> => {
  try {
    const { stdout } = await run(command, args);
    return stdout;
  } catch (error) {
    throw new Error(`${command} failed (${args.join(" ")}): ${String(error)}`, { cause: error });
  }
};

const probeDurationSeconds = async (wavPath: string): Promise<number> => {
  const stdout = await runTool("ffprobe", [
    "-v",
    "error",
    "-show_entries",
    "format=duration",
    "-of",
    "csv=p=0",
    wavPath,
  ]);
  const seconds = Number.parseFloat(stdout.trim());
  if (!Number.isFinite(seconds)) throw new Error(`ffprobe returned no duration for ${wavPath}`);
  return seconds;
};

const fromAvatarScript =
  (tts: TextToSpeech): Speak =>
  async (text, emotion, previousText) =>
    tts.synthesize({ text, lang: "ja", emotion, previousText });

const speakerFor = (actor: DramaActor, provider: TtsProvider): Speak => {
  switch (provider) {
    case "mock":
      return fromAvatarScript(createTts({ provider: "mock" }));
    case "elevenlabs":
      return fromAvatarScript(createTts({ provider, voice: actor.voices.elevenlabs, cacheDir: ttsCacheDir }));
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
  const engines = new Map(drama.actors.map((actor) => [actor.id, speakerFor(actor, provider)]));
  const spoken: ActorLine[] = [];
  for (const [index, line] of drama.lines.entries()) {
    const engine = engines.get(actorOf(drama, line.speaker).id);
    if (!engine) throw new Error(`${drama.courseId}: no voice for "${line.speaker}"`);
    const speech = await engine(line.text, line.emotion, drama.lines[index - 1]?.text);
    const file = `line-${index}.wav`;
    await writeFile(path.join(outDir, file), toWav(speech));
    spoken.push({ file, seconds: speech.samples.length / speech.sampleRate, speech });
  }
  return spoken;
};

const speakNarration = async (drama: Drama, outDir: string, workDir: string): Promise<SpokenLine[]> => {
  const katarite = await openKatarite("kokoro");
  const spoken: SpokenLine[] = [];
  for (const [index, line] of drama.narration.entries()) {
    const rawPath = await writeWav(
      await katarite.speak(line.reading),
      path.join(workDir, `narration-${index}.raw.wav`),
    );
    const file = `narration-${index}.wav`;
    const filter = `atempo=${NARRATION_TEMPO}`;
    const wavPath = path.join(outDir, file);
    await runTool("ffmpeg", [
      "-y",
      "-loglevel",
      "error",
      "-i",
      rawPath,
      "-filter:a",
      filter,
      "-ar",
      String(SAMPLE_RATE_HZ),
      wavPath,
    ]);
    spoken.push({ file, seconds: await probeDurationSeconds(wavPath) });
  }
  return spoken;
};

const renderActor = async (
  drama: Drama,
  actor: DramaActor,
  lines: ActorLine[],
  layout: DramaLayout,
  outDir: string,
) => {
  const mine = drama.lines.flatMap((line, index) => (line.speaker === actor.id ? [{ line, index }] : []));
  const timingByText = new Map(mine.map(({ line, index }) => [line.text, lines[index]?.speech.timing]));
  if (timingByText.size !== mine.length) throw new Error(`${actor.id}: two lines with the same text`);
  const knownTiming = [...timingByText.values()].every((timing) => timing !== undefined);
  const segments = mine.map(({ line, index }) => ({
    text: line.text,
    audio: path.join(outDir, lines[index]?.file ?? ""),
    start: layout.lines[index]?.startSeconds ?? 0,
    emotion: line.emotion,
  }));
  const timing = async (text: string) => timingByText.get(text) ?? [];
  const view = { background: "transparent" };
  const { score, audio } = await compileTimeline(segments, {
    lang: "ja",
    duration: layout.durationSeconds,
    ...(knownTiming ? { timing } : {}),
    view,
  });
  const voicePath = path.join(outDir, `${actor.id}.voice.wav`);
  await writeFile(voicePath, toWav(audio));
  const avatar = await loadAvatar(actor.avatarUrl);
  const width = Math.round((AVATAR_HEIGHT_PX * avatarAspect(avatar.rig, 0)) / 2) * 2;
  const file = `${actor.id}.webm`;
  const out = path.join(outDir, file);
  await render({ avatar, score, audioPath: voicePath, audio: false, out, width, height: AVATAR_HEIGHT_PX, padTop: 0 });
  return file;
};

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
    lines: drama.lines.flatMap((line, index) => {
      const span = layout.lines[index];
      const file = actorLines[index]?.file;
      return span && file ? [{ ...span, speaker: line.speaker, text: line.text, audio: `${dir}/${file}` }] : [];
    }),
    narration: drama.narration.flatMap((line, index) => {
      const span = layout.narration[index];
      const file = narration[index]?.file;
      return span && file ? [{ ...span, text: line.text, audio: `${dir}/${file}` }] : [];
    }),
  };
};

const makeDrama = async (drama: Drama, provider: TtsProvider, workDir: string): Promise<void> => {
  const outDir = path.join(publicDir, dramaDir(drama.courseId));
  await mkdir(outDir, { recursive: true });
  const actorLines = await speakActorLines(drama, outDir, provider);
  const narration = await speakNarration(drama, outDir, workDir);
  const layout = layoutDrama(
    actorLines.map((line) => line.seconds),
    narration.map((line) => line.seconds),
  );
  const tracks: Record<string, string> = {};
  for (const actor of drama.actors) {
    tracks[actor.id] = await renderActor(drama, actor, actorLines, layout, outDir);
  }
  const manifest = manifestOf(drama, layout, tracks, actorLines, narration);
  await writeFile(
    path.join(publicDir, dramaManifestFileName(drama.courseId)),
    `${JSON.stringify(manifest, null, 2)}\n`,
  );
  console.log(`${drama.courseId}: drama ${layout.durationSeconds.toFixed(1)}s (${provider})`);
};

const main = async (): Promise<void> => {
  const args = process.argv.slice(2);
  const provider: TtsProvider = args.includes("--mock")
    ? "mock"
    : args.includes("--kotodama")
      ? "kotodama"
      : "elevenlabs";
  const requested = args.filter((arg) => !arg.startsWith("--"));
  const targets = dramas.filter((drama) => requested.length === 0 || requested.includes(drama.courseId));
  const workDir = await mkdtemp(path.join(tmpdir(), "security-drama-"));
  try {
    for (const drama of targets) {
      await makeDrama(drama, provider, workDir);
    }
  } finally {
    await rm(workDir, { recursive: true, force: true });
  }
};

await main();
