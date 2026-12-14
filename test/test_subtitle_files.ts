import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  courseLanguage,
  englishCourses,
  subtitleFileName,
  videoCourses,
  videoDurationSeconds,
} from "../packages/course/src/index.ts";
import { findDrama } from "../packages/video/src/dramas/index.ts";
import { ENGLISH_MAX_CUE_CHARS } from "../packages/video/src/englishText.ts";
import type { SubtitleFormat } from "../packages/course/src/index.ts";
import { formatSrt, formatVtt, MAX_CUE_CHARS } from "../packages/video/src/subtitles.ts";
import type { SubtitleCue } from "../packages/video/src/subtitles.ts";

const webPublicDir = fileURLToPath(new URL("../packages/web/public/", import.meta.url));
const SRT_BLOCK = /^(\d+)\n(\d{2}):(\d{2}):(\d{2}),(\d{3}) --> (\d{2}):(\d{2}):(\d{2}),(\d{3})\n([^\n]+)$/;
const SECONDS_PER_HOUR = 3600;
const SECONDS_PER_MINUTE = 60;
const MS_PER_SECOND = 1000;

const readSubtitle = (courseId: string, format: SubtitleFormat): string =>
  readFileSync(`${webPublicDir}${subtitleFileName(courseId, format)}`, "utf8");

const secondsOf = (hours: string, minutes: string, seconds: string, ms: string): number =>
  Number(hours) * SECONDS_PER_HOUR +
  Number(minutes) * SECONDS_PER_MINUTE +
  Number(seconds) +
  Number(ms) / MS_PER_SECOND;

const parseSrtBlock = (block: string, index: number): SubtitleCue => {
  const match = SRT_BLOCK.exec(block);
  assert.ok(match, `malformed SRT block ${index + 1}: ${JSON.stringify(block)}`);
  const [, number, sh = "", sm = "", ss = "", sms = "", eh = "", em = "", es = "", ems = "", text = ""] = match;
  assert.equal(Number(number), index + 1);
  return { startSeconds: secondsOf(sh, sm, ss, sms), endSeconds: secondsOf(eh, em, es, ems), text };
};

const parseSrt = (content: string): SubtitleCue[] =>
  content === "" ? [] : content.replace(/\n$/, "").split("\n\n").map(parseSrtBlock);

const assertCuesMoveForward = (courseId: string, cues: readonly SubtitleCue[]): void =>
  cues.forEach((cue, index) => {
    const previousEnd = cues[index - 1]?.endSeconds ?? 0;
    assert.ok(cue.startSeconds >= previousEnd, `${courseId} cue ${index + 1} starts before the previous one ends`);
    assert.ok(cue.endSeconds > cue.startSeconds, `${courseId} cue ${index + 1} is empty in time`);
    assert.ok(cue.text.trim().length > 0, `${courseId} cue ${index + 1} has no text`);
    const maxChars = courseLanguage(courseId) === "en" ? ENGLISH_MAX_CUE_CHARS : MAX_CUE_CHARS;
    assert.ok([...cue.text].length <= maxChars, `${courseId} cue ${index + 1} is too long`);
  });

describe("committed subtitle files", () => {
  videoCourses.forEach((course) => {
    it(`${course.id}: SRT is well formed and the VTT carries the same cues`, () => {
      const srt = readSubtitle(course.id, "srt");
      const cues = parseSrt(srt);
      assert.ok(cues.length > 0);
      assert.equal(formatSrt(cues), srt);
      assert.equal(formatVtt(cues), readSubtitle(course.id, "vtt"));
      assertCuesMoveForward(course.id, cues);
    });

    it(`${course.id}: the last cue ends within the video`, () => {
      const duration = videoDurationSeconds(course.id);
      assert.ok(duration !== undefined, course.id);
      const lastEnd = parseSrt(readSubtitle(course.id, "srt")).at(-1)?.endSeconds ?? 0;
      assert.ok(lastEnd <= duration, `${course.id}: ${lastEnd} > ${duration}`);
    });
  });
});

describe("committed English subtitles say the current script", () => {
  const spaced = (text: string): string => text.replace(/\s+/gu, " ").trim();
  englishCourses.forEach((course) => {
    it(`${course.id}: the whole transcript is the drama, then the lesson, with nothing missing or extra`, () => {
      const said = spaced(
        parseSrt(readSubtitle(course.id, "srt"))
          .map((cue) => cue.text)
          .join(" "),
      );
      const drama = findDrama(course.id);
      const names = new Map(drama?.actors.map((actor) => [actor.id, actor.captionName ?? actor.label]));
      const expected = spaced(
        [
          ...(drama?.lines ?? []).map((line) => `${names.get(line.speaker) ?? ""}: ${line.text}`),
          ...(drama?.narration ?? []).map((line) => line.text),
          ...course.scenes.map((scene) => scene.narration),
        ].join(" "),
      );
      assert.equal(said, expected);
    });
  });
});

// Drama captions hold a whole line and stay up into the pause after it; past this pace a line is too fast to read.
const ENGLISH_MAX_DRAMA_CUE_CHARS_PER_SECOND = 22;

describe("committed English drama subtitles are readable", () => {
  englishCourses.forEach((course) => {
    const drama = findDrama(course.id);
    if (drama === undefined) return;
    it(`${course.id}: one cue per line, at a readable pace`, () => {
      const names = new Map(drama.actors.map((actor) => [actor.id, actor.captionName ?? actor.label]));
      const cues = parseSrt(readSubtitle(course.id, "srt")).slice(0, drama.lines.length);
      assert.deepEqual(
        cues.map((cue) => cue.text),
        drama.lines.map((line) => `${names.get(line.speaker) ?? ""}: ${line.text}`),
      );
      cues.forEach((cue) => {
        const charsPerSecond = cue.text.length / (cue.endSeconds - cue.startSeconds);
        assert.ok(
          charsPerSecond <= ENGLISH_MAX_DRAMA_CUE_CHARS_PER_SECOND,
          `${cue.text} (${charsPerSecond.toFixed(1)}/s)`,
        );
      });
    });
  });
});
