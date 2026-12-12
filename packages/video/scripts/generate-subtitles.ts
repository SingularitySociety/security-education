import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { courses, subtitleFileName } from "@security-education/course";
import type { Course } from "@security-education/course";
import { isCourseReadings, originalTextOf, readingsFileName } from "../src/readings.ts";
import { buildCues, formatSrt, formatVtt, isSentenceTimings, sentenceTimingsFileName } from "../src/subtitles.ts";
import type { SubtitleScene } from "../src/subtitles.ts";
import { durationsFileName, isVoiceDurations, VIDEO_FPS } from "../src/voice.ts";

const packageDir = fileURLToPath(new URL("../", import.meta.url));
const voicePublicDir = path.join(packageDir, "public");
const webPublicDir = fileURLToPath(new URL("../../web/public/", import.meta.url));

const readJson = async <T>(filePath: string, isExpected: (value: unknown) => value is T): Promise<T> => {
  const text = await readFile(filePath, "utf8").catch((error: unknown) => {
    throw new Error(`Cannot read ${filePath}; run \`yarn video:voice\` first`, { cause: error });
  });
  const parsed: unknown = JSON.parse(text);
  if (!isExpected(parsed)) throw new Error(`Unexpected content in ${filePath}`);
  return parsed;
};

const subtitleScenes = async (course: Course): Promise<SubtitleScene[]> => {
  const readings = await readJson(path.join(packageDir, readingsFileName(course.id)), isCourseReadings);
  return course.scenes.map((scene) => ({ id: scene.id, sentences: (readings[scene.id] ?? []).map(originalTextOf) }));
};

const writeSubtitles = async (course: Course): Promise<void> => {
  const narrationSeconds = await readJson(path.join(voicePublicDir, durationsFileName(course.id)), isVoiceDurations);
  const sentenceTimings = await readJson(
    path.join(voicePublicDir, sentenceTimingsFileName(course.id)),
    isSentenceTimings,
  );
  const cues = buildCues(await subtitleScenes(course), { narrationSeconds, sentenceTimings, fps: VIDEO_FPS });
  const srtPath = path.join(webPublicDir, subtitleFileName(course.id, "srt"));
  await mkdir(path.dirname(srtPath), { recursive: true });
  await writeFile(srtPath, formatSrt(cues));
  await writeFile(path.join(webPublicDir, subtitleFileName(course.id, "vtt")), formatVtt(cues));
  console.log(`${course.id}: ${cues.length} cues`);
};

const main = async (): Promise<void> => {
  const requested = process.argv.slice(2);
  const targets = courses.filter((course) => requested.length === 0 || requested.includes(course.id));
  for (const course of targets) {
    await writeSubtitles(course);
  }
};

await main();
