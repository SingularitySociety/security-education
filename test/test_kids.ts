import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import {
  courses,
  dialogueSpeakerPrefix,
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
import { characterImage, dialogueFor, dialogueTimingProblems, stageMomentAt } from "../packages/video/src/kidsStage.ts";
import { joinClips, KIDS_VOICES, voiceRequests } from "../packages/video/src/kidsVoice.ts";
import { buildCues, MAX_CUE_CHARS } from "../packages/video/src/subtitles.ts";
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
    assert.equal(VIDEO_EDITIONS.kids.tag, KIDS_VIDEO_TAG);
  });

  it("gives every scene at least one line, and both characters something to say", () => {
    kidsCourses.forEach((course) => {
      course.scenes.forEach((scene) => assert.ok(scene.dialogue.length > 0, `${course.id}/${scene.id}`));
      const speakers = new Set(course.scenes.flatMap((scene) => scene.dialogue.map((line) => line.speaker)));
      assert.deepEqual([...speakers].sort(), ["macoro", "marumo"]);
    });
  });

  it("has a picture for every face, and the chosen voice for each speaker", () => {
    assert.deepEqual(KIDS_VOICES, { marumo: "Mikko", macoro: "Kodama" });
    SPEAKERS.forEach((speaker) => {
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
  const prefixes = SPEAKERS.map((speaker) => dialogueSpeakerPrefix({ speaker, emotion: "neutral", text: "" }));
  kidsCourses.forEach((course) => {
    it(`${course.id}: every cue names its speaker, fits, and together they say every line`, () => {
      const path = new URL(`../packages/web/public/${subtitleFileName(course.id, "vtt")}`, import.meta.url);
      const cues = readFileSync(path, "utf8")
        .split("\n\n")
        .slice(1)
        .map((block) => block.split("\n").slice(1).join(""))
        .filter((text) => text.length > 0);
      cues.forEach((cue) => {
        assert.ok(
          prefixes.some((prefix) => cue.startsWith(prefix)),
          cue,
        );
        assert.ok([...cue].length <= MAX_CUE_CHARS, cue);
      });
      const spoken = cues.map((cue) => cue.slice(cue.indexOf("：") + 1)).join("");
      const script = course.scenes.flatMap((scene) => scene.dialogue.map((line) => line.text)).join("");
      assert.equal(spoken.replace(/\s+/gu, ""), script.replace(/\s+/gu, ""));
    });
  });
});

describe("speaker cues", () => {
  const timing = { narrationSeconds: { s: 10 }, sentenceTimings: { s: [{ startSeconds: 0, endSeconds: 6 }] }, fps: 30 };
  const long = "あ".repeat(90);

  it("splits a long line and puts the speaker on every piece, within the cue length", () => {
    const cues = buildCues([{ id: "s", sentences: [long], speakers: ["マルモ："] }], timing);
    assert.ok(cues.length > 1);
    cues.forEach((cue) => {
      assert.ok(cue.text.startsWith("マルモ："));
      assert.ok([...cue.text].length <= MAX_CUE_CHARS, cue.text);
    });
    assert.equal(cues.map((cue) => cue.text.slice("マルモ：".length)).join(""), long);
  });

  it("leaves a course without speakers as it was", () => {
    const cues = buildCues([{ id: "s", sentences: [long] }], timing);
    assert.ok(cues.every((cue) => !cue.text.startsWith("マルモ")));
    assert.equal(cues.map((cue) => cue.text).join(""), long);
  });
});

describe("voiceRequests", () => {
  it("asks each speaker's voice for the reading when given, the text otherwise, with the line's face", () => {
    const scene = dialogueScene({ id: "s", kind: "title", title: "t", subtitle: "u" }, [
      marumo("angry", "#9110", "シャープきゅういちいちぜろ"),
      macoro("sad", "うん。"),
    ]);
    assert.deepEqual(voiceRequests(scene), [
      { voice: "Mikko", text: "シャープきゅういちいちぜろ", emotion: "angry" },
      { voice: "Kodama", text: "うん。", emotion: "sad" },
    ]);
  });
});

describe("dialogueTimingProblems", () => {
  const scene = dialogueScene({ id: "s", kind: "title", title: "t", subtitle: "u" }, [
    marumo("happy", "一"),
    macoro("sad", "二"),
  ]);
  const first = { startSeconds: 0, endSeconds: 1 };
  const second = { startSeconds: 1.2, endSeconds: 2 };
  const good = [first, second];

  it("accepts one timing per line, in order", () => {
    assert.deepEqual(dialogueTimingProblems([scene], { s: good }), []);
  });

  it("names a missing scene, a wrong count, and lines that overlap or run backwards", () => {
    assert.match(dialogueTimingProblems([scene], {}).join(), /s: no line timings/);
    assert.match(dialogueTimingProblems([scene], { s: [] }).join(), /2 lines but 0 timings/);
    assert.match(dialogueTimingProblems([scene], { s: [first] }).join(), /2 lines but 1 timings/);
    assert.match(dialogueTimingProblems([scene], { s: [first, second, second] }).join(), /2 lines but 3 timings/);
    assert.match(dialogueTimingProblems([scene], { s: [second, first] }).join(), /line 2 starts before line 1 ends/);
    assert.match(
      dialogueTimingProblems([scene], { s: [first, { startSeconds: 0.5, endSeconds: 2 }] }).join(),
      /line 2 starts before line 1 ends/,
    );
  });

  it("finds nothing wrong with the committed lessons' scripts against matching counts", () => {
    kidsCourses.forEach((course) => {
      const timings = Object.fromEntries(
        course.scenes.map((each) => [
          each.id,
          each.dialogue.map((_, index) => ({ startSeconds: index, endSeconds: index + 0.5 })),
        ]),
      );
      assert.deepEqual(dialogueTimingProblems(course.scenes, timings), []);
    });
  });
});

describe("dialogueFor", () => {
  const timings = { intro: [{ startSeconds: 0, endSeconds: 1 }] };
  const lessonId = kidsCourseId("elementary", "passwords");

  it("gives a lesson scene its timings", () => {
    assert.equal(dialogueFor(lessonId, "intro", timings)?.scene.id, "intro");
  });

  it("gives nothing to an ordinary course, an unknown scene, or a lesson without timings", () => {
    assert.equal(dialogueFor("passwords", "intro", timings), undefined);
    assert.equal(dialogueFor("kids-games", "intro", timings), undefined);
    assert.equal(dialogueFor(lessonId, "nope", timings), undefined);
    assert.equal(dialogueFor(lessonId, "intro", undefined), undefined);
  });
});
