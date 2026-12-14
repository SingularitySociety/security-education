import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  courseLanguage,
  courses,
  findKidsCourse,
  ENGLISH_VIDEO_TAG,
  isSafeReleaseTag,
  KIDS_VIDEO_TAG,
  selectCourses,
  subtitleFileName,
  VIDEO_RELEASE_TAG,
  videoCourses,
} from "@security-education/course";
import { englishSentences } from "../src/englishText.ts";
import { remakeCommand } from "../src/remakeHints.ts";
import type { Course } from "@security-education/course";
import { isCourseReadings, originalTextOf, readingsFileName } from "../src/readings.ts";
import { dramaFrames, dramaManifestFileName, isDramaManifest } from "../src/drama.ts";
import { findDrama } from "../src/dramas/index.ts";
import {
  buildCues,
  dramaCues,
  formatSrt,
  formatVtt,
  isSentenceTimings,
  sentenceTimingsFileName,
} from "../src/subtitles.ts";
import type { SubtitleCue } from "../src/subtitles.ts";
import { dialogueSubtitleScene, dialogueTimingProblems } from "../src/kidsStage.ts";
import type { SubtitleScene } from "../src/subtitles.ts";
import { durationsFileName, isVoiceDurations, VIDEO_FPS } from "../src/voice.ts";

const packageDir = fileURLToPath(new URL("../", import.meta.url));
const voicePublicDir = path.join(packageDir, "public");
const webPublicDir = fileURLToPath(new URL("../../web/public/", import.meta.url));

const readJson = async <T>(
  filePath: string,
  isExpected: (value: unknown) => value is T,
  remedy: string,
): Promise<T> => {
  const text = await readFile(filePath, "utf8").catch((error: unknown) => {
    throw new Error(`Cannot read ${filePath}; ${remedy}`, { cause: error });
  });
  const parsed: unknown = JSON.parse(text);
  if (!isExpected(parsed)) throw new Error(`Unexpected content in ${filePath}`);
  return parsed;
};

const subtitleScenes = async (course: Course): Promise<SubtitleScene[]> => {
  const kids = findKidsCourse(course.id);
  if (kids) return kids.scenes.map(dialogueSubtitleScene);
  if (courseLanguage(course.id) === "en")
    return course.scenes.map((scene) => ({ id: scene.id, sentences: englishSentences(scene.narration) }));
  const readings = await readJson(
    path.join(packageDir, readingsFileName(course.id)),
    isCourseReadings,
    `write the readings for the current script there, then check them with \`yarn workspace @security-education/video readings:check ${course.id}\``,
  );
  return course.scenes.map((scene) => ({ id: scene.id, sentences: (readings[scene.id] ?? []).map(originalTextOf) }));
};

/** The drama's own cues and the frame where the course's first scene starts after it. */
const openingOf = async (courseId: string): Promise<{ cues: SubtitleCue[]; firstFrame: number }> => {
  const drama = findDrama(courseId);
  if (!drama) return { cues: [], firstFrame: 0 };
  const manifestPath = path.join(voicePublicDir, dramaManifestFileName(courseId));
  const manifest = await readJson(manifestPath, isDramaManifest, `run \`${remakeCommand("drama", courseId)}\` first`);
  const labels = Object.fromEntries(drama.actors.map((actor) => [actor.id, actor.captionName ?? actor.label]));
  return {
    cues: dramaCues(manifest, labels, courseLanguage(courseId)),
    firstFrame: dramaFrames(manifest.durationSeconds, VIDEO_FPS),
  };
};

const writeSubtitles = async (course: Course): Promise<void> => {
  const narrationSeconds = await readJson(
    path.join(voicePublicDir, durationsFileName(course.id)),
    isVoiceDurations,
    `run \`${remakeCommand("voice", course.id)}\` first`,
  );
  const sentenceTimings = await readJson(
    path.join(voicePublicDir, sentenceTimingsFileName(course.id)),
    isSentenceTimings,
    `run \`${remakeCommand("voice", course.id)}\` first`,
  );
  const kids = findKidsCourse(course.id);
  const problems = kids ? dialogueTimingProblems(kids.scenes, sentenceTimings, narrationSeconds) : [];
  if (problems.length > 0)
    throw new Error(
      `Line timings for ${course.id} do not match; run \`${remakeCommand("voice", course.id)}\`.\n${problems.join("\n")}`,
    );
  const opening = await openingOf(course.id);
  const timing = { narrationSeconds, sentenceTimings, fps: VIDEO_FPS, language: courseLanguage(course.id) };
  const cues = [...opening.cues, ...buildCues(await subtitleScenes(course), timing, opening.firstFrame)];
  const srtPath = path.join(webPublicDir, subtitleFileName(course.id, "srt"));
  await mkdir(path.dirname(srtPath), { recursive: true });
  await writeFile(srtPath, formatSrt(cues));
  await writeFile(path.join(webPublicDir, subtitleFileName(course.id, "vtt")), formatVtt(cues));
  console.log(`${course.id}: ${cues.length} cues`);
};

const main = async (): Promise<void> => {
  const unsafe = [VIDEO_RELEASE_TAG, ENGLISH_VIDEO_TAG, KIDS_VIDEO_TAG].filter((tag) => !isSafeReleaseTag(tag));
  if (unsafe.length > 0) throw new Error(`Not a safe video tag: ${unsafe.join(", ")}`);
  const targets = selectCourses(process.argv.slice(2), courses, videoCourses);
  for (const course of targets) {
    await writeSubtitles(course);
  }
};

await main();
