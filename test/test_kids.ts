import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import {
  courses,
  dialogueCaption,
  dialogueScene,
  findKidsCourse,
  KIDS_VIDEO_TAG,
  kidsCourseId,
  kidsCourses,
  macoro,
  marumo,
  QUIZ_QUESTION_COUNT,
  subtitleFileName,
  videoCourses,
  videoTagFor,
  type DialogueLine,
  type KidsEmotion,
  type KidsSpeaker,
} from "../packages/course/src/index.ts";
import { characterImage, stageMomentAt } from "../packages/video/src/kidsStage.ts";
import { joinClips, KIDS_VOICES } from "../packages/video/src/kidsVoice.ts";
import { parsePublishArgs } from "../packages/video/src/remakeHints.ts";
import { VIDEO_EDITIONS } from "../packages/video/src/videoEditions.ts";

const SPEAKERS: readonly KidsSpeaker[] = ["marumo", "macoro"];
const EMOTIONS: readonly KidsEmotion[] = ["neutral", "happy", "sad", "angry", "surprised", "relaxed"];

const clip = (length: number, sampleRate = 10) => ({ samples: new Float32Array(length).fill(1), sampleRate });

describe("joinClips", () => {
  it("places each clip after the previous one and a gap, and says where each sits", () => {
    const joined = joinClips([clip(10), clip(20), clip(5)], 0.5);
    assert.equal(joined.sampleRate, 10);
    assert.equal(joined.samples.length, 10 + 5 + 20 + 5 + 5);
    assert.deepEqual(joined.spans, [
      { startSeconds: 0, endSeconds: 1 },
      { startSeconds: 1.5, endSeconds: 3.5 },
      { startSeconds: 4, endSeconds: 4.5 },
    ]);
    assert.equal(joined.samples[12], 0, "the gap is silent");
    assert.equal(joined.samples[16], 1);
  });

  it("gives one clip back unchanged, and nothing for no clips", () => {
    assert.deepEqual(joinClips([clip(4)], 1).spans, [{ startSeconds: 0, endSeconds: 0.4 }]);
    const empty = joinClips([], 1);
    assert.equal(empty.samples.length, 0);
    assert.deepEqual(empty.spans, []);
  });

  it("refuses clips at different sample rates", () => {
    assert.throws(() => joinClips([clip(4, 10), clip(4, 20)], 0), /one sample rate/);
  });
});

describe("stageMomentAt", () => {
  const lines: DialogueLine[] = [marumo("happy", "一"), macoro("surprised", "二"), marumo("angry", "三")];
  const spans = [
    { startSeconds: 0, endSeconds: 1 },
    { startSeconds: 1.5, endSeconds: 2.5 },
    { startSeconds: 3, endSeconds: 4 },
  ];

  it("shows nobody talking before the first line, both faces neutral", () => {
    assert.deepEqual(stageMomentAt(lines, spans, -0.2), {
      lineIndex: undefined,
      speaking: undefined,
      emotions: { marumo: "neutral", macoro: "neutral" },
    });
  });

  it("follows the line being spoken", () => {
    assert.deepEqual(stageMomentAt(lines, spans, 0.5), {
      lineIndex: 0,
      speaking: "marumo",
      emotions: { marumo: "happy", macoro: "neutral" },
    });
    assert.deepEqual(stageMomentAt(lines, spans, 2), {
      lineIndex: 1,
      speaking: "macoro",
      emotions: { marumo: "happy", macoro: "surprised" },
    });
  });

  it("keeps the last line and every face through a pause, with nobody talking", () => {
    assert.deepEqual(stageMomentAt(lines, spans, 2.7), {
      lineIndex: 1,
      speaking: undefined,
      emotions: { marumo: "happy", macoro: "surprised" },
    });
  });

  it("keeps each character's own latest face after the audio ends", () => {
    assert.deepEqual(stageMomentAt(lines, spans, 10), {
      lineIndex: 2,
      speaking: undefined,
      emotions: { marumo: "angry", macoro: "surprised" },
    });
  });

  it("copes with no lines or no timings", () => {
    assert.equal(stageMomentAt([], [], 1).lineIndex, undefined);
    assert.equal(stageMomentAt(lines, [], 1).speaking, undefined);
  });
});

describe("dialogueScene", () => {
  it("writes the narration as every line with its speaker", () => {
    const scene = dialogueScene({ id: "s", kind: "title", title: "t", subtitle: "u" }, [
      marumo("happy", "やあ。"),
      macoro("sad", "うん。", "うん"),
    ]);
    assert.equal(scene.narration, "マルモ「やあ。」マコロ「うん。」");
    assert.equal(scene.dialogue[1]?.reading, "うん");
    assert.equal(marumo("happy", "x").reading, undefined);
  });
});

describe("lessons for students", () => {
  it("each id is made from its grade and topic, and is distinct from every other video", () => {
    kidsCourses.forEach((course) => assert.equal(course.id, kidsCourseId(course.grade, course.topic)));
    assert.equal(new Set(videoCourses.map((course) => course.id)).size, videoCourses.length);
  });

  it("stays out of the Japanese catalog, and the older family course is not taken for one", () => {
    kidsCourses.forEach((course) => assert.ok(!courses.some((japanese) => japanese.id === course.id)));
    assert.equal(findKidsCourse("kids-games"), undefined);
  });

  it("puts videos and subtitles under their own tag, and publishes them as their own edition", () => {
    kidsCourses.forEach((course) => {
      assert.equal(videoTagFor(course.id), KIDS_VIDEO_TAG);
      assert.ok(subtitleFileName(course.id, "vtt").startsWith(`subtitles/${KIDS_VIDEO_TAG}/`));
    });
    assert.notEqual(videoTagFor("kids-games"), KIDS_VIDEO_TAG);
    assert.deepEqual(parsePublishArgs(["kids"]), ["kids"]);
    assert.deepEqual(VIDEO_EDITIONS.kids.courses, kidsCourses);
  });

  it("gives every scene at least one line, and both characters something to say", () => {
    kidsCourses.forEach((course) => {
      course.scenes.forEach((scene) => assert.ok(scene.dialogue.length > 0, `${course.id}/${scene.id}`));
      const speakers = new Set(course.scenes.flatMap((scene) => scene.dialogue.map((line) => line.speaker)));
      assert.deepEqual([...speakers].sort(), ["macoro", "marumo"]);
    });
  });

  it("has a picture for every face and a voice for every speaker", () => {
    SPEAKERS.forEach((speaker) => {
      assert.ok(KIDS_VOICES[speaker].length > 0);
      EMOTIONS.forEach((emotion) => {
        const file = new URL(`../packages/video/public/${characterImage(speaker, emotion)}`, import.meta.url);
        assert.ok(existsSync(file), file.pathname);
      });
    });
  });

  it("draws a different set of questions between attempts", () => {
    kidsCourses.forEach((course) => assert.ok(course.questionPool.length > QUIZ_QUESTION_COUNT, course.id));
  });
});

describe("committed subtitles for students say the current script", () => {
  kidsCourses.forEach((course) => {
    it(course.id, () => {
      const vtt = readFileSync(
        new URL(`../packages/web/public/${subtitleFileName(course.id, "vtt")}`, import.meta.url),
        "utf8",
      );
      const cueText = vtt
        .split("\n\n")
        .slice(1)
        .map((block) => block.split("\n").slice(1).join(""))
        .join("");
      const script = course.scenes.flatMap((scene) => scene.dialogue.map(dialogueCaption)).join("");
      assert.equal(cueText.replace(/\s+/gu, ""), script.replace(/\s+/gu, ""));
    });
  });
});
