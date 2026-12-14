import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Katarite, Speech } from "@yomiscript/core";
import { openKatarite, writeWav } from "yomiscript";
import {
  courseLanguage,
  courses,
  findKidsCourse,
  selectCourses,
  videoCourses,
  voiceFileName,
} from "@security-education/course";
import type { Course, Scene } from "@security-education/course";
import { durationsFileName, NARRATION_TEMPO, type VoiceDurations } from "../src/voice.ts";
import { isCourseReadings, readingProblem, readingsFileName, type CourseReadings } from "../src/readings.ts";
import { sentenceTimingsFileName, type SentenceSpan, type SentenceTimings } from "../src/subtitles.ts";
import { probeDurationSeconds, runTool } from "./audioTools.ts";
import { englishNarrator, synthesizeEnglishCourse } from "./english-voice.ts";
import { synthesizeKidsCourse } from "./kids-voice.ts";
import { assertNoNodeDebug } from "../src/nodeDebug.ts";

const SAMPLE_RATE_HZ = 48000;
const SENTENCE_GAP_SECONDS = 0.3;
const packageDir = fileURLToPath(new URL("../", import.meta.url));
const publicDir = path.join(packageDir, "public");
const ttsCacheDir = path.join(packageDir, ".drama-tts-cache");

const loadReadings = async (course: Course): Promise<CourseReadings> => {
  const readingsPath = path.join(packageDir, readingsFileName(course.id));
  const parsed: unknown = JSON.parse(await readFile(readingsPath, "utf8"));
  if (!isCourseReadings(parsed)) throw new Error(`Unexpected content in ${readingsPath}`);
  const problems = course.scenes.flatMap((scene) => {
    const problem = readingProblem(scene.narration, parsed[scene.id]);
    return problem === undefined ? [] : [`${scene.id}: ${problem}`];
  });
  if (problems.length > 0)
    throw new Error(`Readings in ${readingsPath} do not match the script:\n${problems.join("\n")}`);
  return parsed;
};

const joinWithGaps = (speeches: readonly Speech[]): Speech => {
  const sampleRate = speeches[0]?.sampleRate ?? SAMPLE_RATE_HZ;
  const gap = new Float32Array(Math.round(SENTENCE_GAP_SECONDS * sampleRate));
  const parts = speeches.flatMap((speech, index) => (index === 0 ? [speech.samples] : [gap, speech.samples]));
  const samples = new Float32Array(parts.reduce((length, part) => length + part.length, 0));
  parts.reduce((offset, part) => {
    samples.set(part, offset);
    return offset + part.length;
  }, 0);
  return { samples, sampleRate, texts: [], times: [] };
};

// atempo shortens the whole scene evenly, so each sentence's place in the raw audio scales by the same factor.
const sentenceSpans = (speeches: readonly Speech[]): SentenceSpan[] =>
  speeches.reduce<{ spans: SentenceSpan[]; startSeconds: number }>(
    ({ spans, startSeconds }, speech) => {
      const endSeconds = startSeconds + speech.samples.length / speech.sampleRate;
      const span = { startSeconds: startSeconds / NARRATION_TEMPO, endSeconds: endSeconds / NARRATION_TEMPO };
      return { spans: [...spans, span], startSeconds: endSeconds + SENTENCE_GAP_SECONDS };
    },
    { spans: [], startSeconds: 0 },
  ).spans;

type SceneVoice = { seconds: number; spans: SentenceSpan[] };

const synthesizeScene = async (
  katarite: Katarite,
  utterances: readonly string[],
  wavPath: string,
  workDir: string,
): Promise<SceneVoice> => {
  const speeches: Speech[] = [];
  for (const utterance of utterances) {
    speeches.push(await katarite.speak(utterance));
  }
  const rawPath = await writeWav(joinWithGaps(speeches), path.join(workDir, `${path.basename(wavPath)}.raw.wav`));
  await runTool("ffmpeg", [
    "-y",
    "-loglevel",
    "error",
    "-i",
    rawPath,
    "-filter:a",
    `atempo=${NARRATION_TEMPO}`,
    "-ar",
    String(SAMPLE_RATE_HZ),
    wavPath,
  ]);
  return { seconds: await probeDurationSeconds(wavPath), spans: sentenceSpans(speeches) };
};

const synthesizeCourse = async (katarite: Katarite, course: Course, workDir: string): Promise<void> => {
  const readings = await loadReadings(course);
  await mkdir(path.join(publicDir, path.dirname(voiceFileName(course.id, "x"))), { recursive: true });
  const durations: VoiceDurations = {};
  const sentenceTimings: SentenceTimings = {};
  for (const scene of course.scenes) {
    const wavPath = path.join(publicDir, voiceFileName(course.id, scene.id));
    const voice = await synthesizeScene(katarite, readingsFor(readings, scene), wavPath, workDir);
    durations[scene.id] = voice.seconds;
    sentenceTimings[scene.id] = voice.spans;
  }
  await writeFile(path.join(publicDir, durationsFileName(course.id)), `${JSON.stringify(durations, null, 2)}\n`);
  await writeFile(
    path.join(publicDir, sentenceTimingsFileName(course.id)),
    `${JSON.stringify(sentenceTimings, null, 2)}\n`,
  );
  const totalSeconds = Object.values(durations).reduce((sum, seconds) => sum + seconds, 0);
  console.log(`${course.id}: ${course.scenes.length} scenes, narration ${totalSeconds.toFixed(1)}s`);
};

const readingsFor = (readings: CourseReadings, scene: Scene): string[] => readings[scene.id] ?? [];

const synthesizeKids = async (targets: readonly Course[], workDir: string): Promise<void> => {
  for (const target of targets) {
    const course = findKidsCourse(target.id);
    if (course) await synthesizeKidsCourse(course, { publicDir, workDir, cacheDir: ttsCacheDir });
  }
};

const synthesizeAll = async (targets: readonly Course[], workDir: string): Promise<void> => {
  await synthesizeKids(targets, workDir);
  const narrated = targets.filter((course) => !findKidsCourse(course.id));
  const japanese = narrated.filter((course) => courseLanguage(course.id) === "ja");
  const english = narrated.filter((course) => courseLanguage(course.id) === "en");
  const katarite = japanese.length > 0 ? await openKatarite("kokoro") : undefined;
  for (const course of japanese) {
    if (katarite) await synthesizeCourse(katarite, course, workDir);
  }
  if (english.length === 0) return;
  const narrator = englishNarrator(ttsCacheDir);
  for (const course of english) {
    await synthesizeEnglishCourse(narrator, course, publicDir, workDir);
  }
};

// English courses and the lessons for students are read by paid voices, so they are made only when named.
const main = async (): Promise<void> => {
  assertNoNodeDebug(process.env.NODE_DEBUG);
  const targets = selectCourses(process.argv.slice(2), courses, videoCourses);
  const workDir = await mkdtemp(path.join(tmpdir(), "security-voice-"));
  try {
    await synthesizeAll(targets, workDir);
  } finally {
    await rm(workDir, { recursive: true, force: true });
  }
};

await main();
