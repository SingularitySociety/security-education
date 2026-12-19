import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { courseLanguage, kidsCourses, subtitleFileName, videoCourses } from "../packages/course/src/index.ts";
import { dramas } from "../packages/video/src/dramas/index.ts";
import { dialogueSubtitleScene } from "../packages/video/src/kidsStage.ts";
import { isCourseReadings, originalTextOf } from "../packages/video/src/readings.ts";
import { isCommaInsideSpelledNumber } from "../packages/video/src/spelledNumbers.ts";
import { buildCues, dramaCues, type SubtitleCue, type SubtitleScene } from "../packages/video/src/subtitles.ts";
import type { DramaManifest } from "../packages/video/src/drama.ts";

const commaIndexes = (text: string): number[] => [...text].flatMap((char, index) => (char === "、" ? [index] : []));

const insideAt = (text: string): boolean[] =>
  commaIndexes(text).map((index) => isCommaInsideSpelledNumber([...text], index));

describe("isCommaInsideSpelledNumber", () => {
  it("holds every comma between the digits of a number", () => {
    assert.deepEqual(insideAt("いち、いち、きゅう番です。"), [true, true]);
    assert.deepEqual(insideAt("きゅう、いち、いち、ゼロに相談します。"), [true, true, true]);
    assert.deepEqual(insideAt("ゼロ、いち、にい、さん"), [true, true, true]);
    assert.deepEqual(insideAt("です。いち、はち、はち"), [true, true]);
    assert.deepEqual(insideAt("電話の、シャープ、きゅう、いち、いち、ゼロ"), [false, true, true, true, true]);
  });

  it("lets a comma before or after the number break", () => {
    assert.deepEqual(insideAt("すぐに、いち、いち、ゼロ番です。"), [false, true, true]);
    assert.deepEqual(insideAt("いち、はち、はち番や、窓口です。"), [true, true, false]);
    assert.deepEqual(insideAt("まず、落ち着きます。"), [false]);
    assert.deepEqual(insideAt("さんま、いわし"), [false]);
  });

  it("treats a speaker label or a closing bracket as the start of the number", () => {
    assert.deepEqual(insideAt("先生：いち、いち、きゅう番"), [true, true]);
    assert.deepEqual(insideAt("『緊急』いち、いち、きゅう番"), [true, true]);
    assert.deepEqual(insideAt("お店やさん、いち"), [false]);
    assert.deepEqual(insideAt("相談のシャープ、きゅう、いち、いち、ゼロ"), [true, true, true, true]);
    assert.deepEqual(insideAt("𠮷さん、いち、いち"), [false, true]);
    assert.deepEqual(insideAt("吉さん、いち、いち"), [false, true]);
  });

  it("answers false for anything that is not a comma, and at the edges", () => {
    assert.equal(isCommaInsideSpelledNumber([..."いち。いち"], 2), false);
    assert.equal(isCommaInsideSpelledNumber([..."、いち"], 0), false);
    assert.equal(isCommaInsideSpelledNumber([..."いち、"], 2), false);
    assert.equal(isCommaInsideSpelledNumber([], 0), false);
    assert.equal(isCommaInsideSpelledNumber([..."いち"], -1), false);
  });
});

const FPS = 30;
const READINGS_DIR = path.join(import.meta.dirname, "../packages/video/readings");
const WEB_PUBLIC_DIR = path.join(import.meta.dirname, "../packages/web/public");
const DIGIT = "(?:いち|にい|にー|に|さん|よん|ごう|ご|ろく|なな|はち|きゅう|ゼロ|ぜろ|れい)";
// Written apart from the rule under test, so a hole in the rule cannot hide itself here.
const ENDS_ON_DIGIT = new RegExp(`(?:(?:^|[^\\p{L}\\p{N}])${DIGIT}|シャープ)、$`, "u");
const STARTS_ON_DIGIT = new RegExp(`^${DIGIT}`, "u");
const SPEAKER_LABEL = /^[^、。：「」]{1,12}：/u;

const splitsNumber = (cues: readonly SubtitleCue[]): string[] =>
  cues.slice(1).flatMap((cue, index) => {
    const previous = cues[index]?.text ?? "";
    const next = cue.text.replace(SPEAKER_LABEL, "");
    return ENDS_ON_DIGIT.test(previous) && STARTS_ON_DIGIT.test(next) ? [`${previous} | ${cue.text}`] : [];
  });

const oneSecondEach = (scenes: readonly SubtitleScene[]) => ({
  narrationSeconds: Object.fromEntries(scenes.map((scene) => [scene.id, scene.sentences.length + 1])),
  sentenceTimings: Object.fromEntries(
    scenes.map((scene) => [scene.id, scene.sentences.map((_, i) => ({ startSeconds: i, endSeconds: i + 1 }))]),
  ),
  fps: FPS,
  language: "ja" as const,
});

const readingScenes = (fileName: string): SubtitleScene[] => {
  const readings: unknown = JSON.parse(readFileSync(path.join(READINGS_DIR, fileName), "utf8"));
  if (!isCourseReadings(readings)) throw new Error(`Malformed readings: ${fileName}`);
  return Object.entries(readings).map(([id, utterances]) => ({ id, sentences: utterances.map(originalTextOf) }));
};

const courseCues = (): SubtitleCue[] =>
  readdirSync(READINGS_DIR)
    .filter((fileName) => fileName.endsWith(".json"))
    .flatMap((fileName) => {
      const scenes = readingScenes(fileName);
      return buildCues(scenes, oneSecondEach(scenes));
    });

const kidsCues = (): SubtitleCue[] =>
  kidsCourses.flatMap((course) => {
    const scenes = course.scenes.map(dialogueSubtitleScene);
    return buildCues(scenes, oneSecondEach(scenes));
  });

const timed = <Line extends { text: string }>(lines: readonly Line[]) =>
  lines.map((line, i) => ({ ...line, audio: "", startSeconds: i, endSeconds: i + 1 }));

const openingCues = (): SubtitleCue[] =>
  dramas
    .filter((drama) => courseLanguage(drama.courseId) === "ja")
    .flatMap((drama) => {
      const manifest: DramaManifest = {
        durationSeconds: drama.lines.length + drama.narration.length + 1,
        stopSeconds: drama.lines.length,
        tracks: {},
        lines: timed(drama.lines),
        narration: timed(drama.narration),
      };
      const labels = Object.fromEntries(drama.actors.map((actor) => [actor.id, actor.captionName ?? actor.label]));
      return dramaCues(manifest, labels, "ja");
    });

describe("subtitles built the way the subtitle script builds them", () => {
  it("find spelled-out numbers to check", () => {
    assert.ok(courseCues().some((cue) => cue.text.includes("いち、いち、きゅう")));
    assert.ok(kidsCues().length > 0);
    assert.ok(openingCues().length > 0);
  });

  it("never break a course narration inside a spelled-out number", () => {
    assert.deepEqual(splitsNumber(courseCues()), []);
  });

  it("never break a kids' line inside a spelled-out number, with each speaker name taking room", () => {
    assert.deepEqual(splitsNumber(kidsCues()), []);
  });

  it("never break an opening drama line inside a spelled-out number, with the speaker label taking room", () => {
    assert.deepEqual(splitsNumber(openingCues()), []);
  });

  it("keeps the whole number in the first cue of a labelled line", () => {
    const manifest: DramaManifest = {
      durationSeconds: 3,
      stopSeconds: 1,
      tracks: {},
      lines: timed([
        {
          speaker: "teacher",
          text: "いち、いち、きゅう番に電話して救急車を呼んでもらうように近くの大人に頼みましょう。",
        },
      ]),
      narration: timed([{ text: "おわり。" }]),
    };
    const [first] = dramaCues(manifest, { teacher: "先生" }, "ja");
    assert.ok(first?.text.startsWith("先生：いち、いち、きゅう番"), String(first?.text));
  });
});

const committedCues = (courseId: string): SubtitleCue[] =>
  readFileSync(path.join(WEB_PUBLIC_DIR, subtitleFileName(courseId, "srt")), "utf8")
    .replace(/\n$/, "")
    .split("\n\n")
    .map((block) => ({ startSeconds: 0, endSeconds: 0, text: block.split("\n").slice(2).join("\n") }));

describe("committed subtitle files", () => {
  it("never break a spelled-out number across cues, including files carried over from an earlier release", () => {
    const splits = videoCourses
      .filter((course) => courseLanguage(course.id) === "ja")
      .flatMap((course) => splitsNumber(committedCues(course.id)).map((split) => `${course.id}: ${split}`));
    assert.deepEqual(splits, []);
  });
});
