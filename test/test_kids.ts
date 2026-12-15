import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import {
  courses,
  dialogueScene,
  findKidsCourse,
  findVideoCourse,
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
import {
  characterImage,
  dialogueFor,
  dialogueSubtitleScene,
  dialogueTimingProblems,
  stageMomentAt,
} from "../packages/video/src/kidsStage.ts";
import { joinClips, KIDS_VOICES, speakScene, voiceRequests } from "../packages/video/src/kidsVoice.ts";
import { buildCues, MAX_CUE_CHARS } from "../packages/video/src/subtitles.ts";
import { parsePublishArgs } from "../packages/video/src/remakeHints.ts";
import { VIDEO_EDITIONS } from "../packages/video/src/videoEditions.ts";

const SPEAKERS: readonly KidsSpeaker[] = ["marumo", "macoro"];
// Written out rather than taken from dialogueSpeakerPrefix, so a swapped name there turns these tests red.
const EXPECTED_PREFIX: Record<KidsSpeaker, string> = { marumo: "マルモ：", macoro: "マコロ：" };
const EMOTIONS: readonly KidsEmotion[] = ["neutral", "happy", "sad", "angry", "surprised", "relaxed"];

const clip = (length: number, sampleRate = 10, value = 1) => ({
  samples: new Float32Array(length).fill(value),
  sampleRate,
});

describe("joinClips", () => {
  it("places each clip after the previous one and a gap, and says where each sits", () => {
    const joined = joinClips([clip(10, 10, 1), clip(20, 10, 2), clip(5, 10, 3)], 0.5);
    assert.equal(joined.sampleRate, 10);
    assert.equal(joined.samples.length, 10 + 5 + 20 + 5 + 5);
    assert.deepEqual(joined.spans, [
      { startSeconds: 0, endSeconds: 1 },
      { startSeconds: 1.5, endSeconds: 3.5 },
      { startSeconds: 4, endSeconds: 4.5 },
    ]);
    const expected = [
      ...Array(10).fill(1),
      ...Array(5).fill(0),
      ...Array(20).fill(2),
      ...Array(5).fill(0),
      ...Array(5).fill(3),
    ];
    assert.deepEqual([...joined.samples], expected, "every clip in its place, silent gaps between");
  });

  it("gives one clip back unchanged, and nothing for no clips", () => {
    const single = joinClips([clip(4, 10, 7)], 1);
    assert.deepEqual(single.spans, [{ startSeconds: 0, endSeconds: 0.4 }]);
    assert.deepEqual([...single.samples], [7, 7, 7, 7]);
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

  it("starts a line exactly at its start, and stops the talking exactly at its end", () => {
    assert.deepEqual(
      [0, 1, 1.5].map((seconds) => stageMomentAt(lines, spans, seconds)),
      [
        { lineIndex: 0, speaking: "marumo", emotions: { marumo: "happy", macoro: "neutral" } },
        { lineIndex: 0, speaking: undefined, emotions: { marumo: "happy", macoro: "neutral" } },
        { lineIndex: 1, speaking: "macoro", emotions: { marumo: "happy", macoro: "surprised" } },
      ],
    );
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
  it("registers every lesson, each one found as a video", () => {
    const lessons = [
      "kids-elementary-passwords",
      "kids-junior-high-passwords",
      "kids-elementary-strangers",
      "kids-junior-high-strangers",
      "kids-elementary-photos",
      "kids-junior-high-photos",
      "kids-elementary-bullying",
      "kids-junior-high-bullying",
      "kids-elementary-rumors",
      "kids-junior-high-rumors",
      "kids-elementary-money",
      "kids-junior-high-money",
      "kids-elementary-links",
      "kids-junior-high-links",
      "kids-elementary-apps",
      "kids-junior-high-apps",
      "kids-elementary-copyright",
      "kids-junior-high-copyright",
      "kids-elementary-ai",
      "kids-junior-high-ai",
      "kids-elementary-time",
      "kids-junior-high-time",
      "kids-elementary-device",
      "kids-junior-high-device",
      "kids-elementary-accounts",
      "kids-junior-high-accounts",
    ];
    assert.deepEqual(kidsCourses.map((course) => course.id).sort(), [...lessons].sort());
    lessons.forEach((id) => assert.equal(findVideoCourse(id)?.id, id, id));
  });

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
        const image = characterImage(speaker, emotion);
        assert.equal(image, `kids/characters/${speaker}-${emotion}.png`);
        const file = new URL(`../packages/video/public/${image}`, import.meta.url);
        assert.ok(existsSync(file), file.pathname);
      });
    });
  });

  it("draws a different set of questions between attempts", () => {
    kidsCourses.forEach((course) => assert.ok(course.questionPool.length > QUIZ_QUESTION_COUNT, course.id));
  });
});

const pipelineCueTexts = (course: (typeof kidsCourses)[number]): string[] => {
  const sentenceTimings = Object.fromEntries(
    course.scenes.map((each) => [
      each.id,
      each.dialogue.map((_, index) => ({ startSeconds: index * 10, endSeconds: index * 10 + 9 })),
    ]),
  );
  const narrationSeconds = Object.fromEntries(course.scenes.map((each) => [each.id, each.dialogue.length * 10]));
  return buildCues(course.scenes.map(dialogueSubtitleScene), { narrationSeconds, sentenceTimings, fps: 30 }).map(
    (cue) => cue.text,
  );
};

describe("committed subtitles for students say the current script", () => {
  kidsCourses.forEach((course) => {
    it(`${course.id}: the cues are, in order, what the script makes, each within the cue length`, () => {
      const path = new URL(`../packages/web/public/${subtitleFileName(course.id, "vtt")}`, import.meta.url);
      const cues = readFileSync(path, "utf8")
        .split("\n\n")
        .slice(1)
        .map((block) => block.split("\n").slice(1).join("\n").trim())
        .filter((text) => text.length > 0);
      assert.deepEqual(cues, pipelineCueTexts(course));
      cues.forEach((cue) => assert.ok([...cue].length <= MAX_CUE_CHARS, cue));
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
  const audio: Record<string, number> = { s: 2 };
  const problems = (spans: { startSeconds: number; endSeconds: number }[] | undefined, durations = audio) =>
    dialogueTimingProblems([scene], spans === undefined ? {} : { s: spans }, durations).join();

  it("accepts one timing per line, in order, inside the scene's audio", () => {
    assert.equal(problems([first, second]), "");
    assert.equal(problems([first, { startSeconds: 1.2, endSeconds: 2.04 }]), "");
  });

  it("names a missing scene, a wrong count, and lines that overlap, run backwards or end before they start", () => {
    assert.match(problems(undefined), /s: no line timings/);
    assert.match(problems([]), /2 lines but 0 timings/);
    assert.match(problems([first]), /2 lines but 1 timings/);
    assert.match(problems([first, second, second]), /2 lines but 3 timings/);
    assert.match(problems([second, first]), /line 2 starts before/);
    assert.match(problems([first, { startSeconds: 0.5, endSeconds: 2 }]), /line 2 starts before/);
    assert.match(problems([{ startSeconds: 1, endSeconds: 0.5 }, second]), /line 1 .*ends before it starts/);
  });

  it("names an ordered line that runs past the scene's audio, and a scene with no audio length", () => {
    assert.match(problems([first, { startSeconds: 60, endSeconds: 65 }]), /ends at 65s, after the 2s audio/);
    assert.match(problems([first, second], {}), /s: no audio length/);
  });

  it("finds nothing wrong with the lessons' scripts against matching timings", () => {
    kidsCourses.forEach((course) => {
      const timings = Object.fromEntries(
        course.scenes.map((each) => [
          each.id,
          each.dialogue.map((_, index) => ({ startSeconds: index, endSeconds: index + 0.5 })),
        ]),
      );
      const durations = Object.fromEntries(course.scenes.map((each) => [each.id, each.dialogue.length]));
      assert.deepEqual(dialogueTimingProblems(course.scenes, timings, durations), []);
    });
  });
});

describe("speakScene", () => {
  it("asks for every line in order with its speaker's voice, reading and face, and returns the clips in order", async () => {
    const scene = dialogueScene({ id: "s", kind: "title", title: "t", subtitle: "u" }, [
      macoro("surprised", "えっ"),
      marumo("angry", "#9110", "シャープきゅういちいちぜろ"),
    ]);
    const asked: string[] = [];
    const clips = await speakScene(scene, async (request) => {
      asked.push(`${request.voice}/${request.emotion}/${request.text}`);
      return { samples: new Float32Array(asked.length), sampleRate: 24000 };
    });
    assert.deepEqual(asked, ["Kodama/surprised/えっ", "Mikko/angry/シャープきゅういちいちぜろ"]);
    assert.deepEqual(
      clips.map((clip) => clip.samples.length),
      [1, 2],
    );
  });
});

describe("a lesson's subtitles, from the script through the cue builder", () => {
  kidsCourses.forEach((course) => {
    it(`${course.id}: every cue carries the speaker of the line it comes from, continuations included`, () => {
      const scenes = course.scenes.map(dialogueSubtitleScene);
      const sentenceTimings = Object.fromEntries(
        course.scenes.map((each) => [
          each.id,
          each.dialogue.map((_, index) => ({ startSeconds: index * 10, endSeconds: index * 10 + 9 })),
        ]),
      );
      const narrationSeconds = Object.fromEntries(course.scenes.map((each) => [each.id, each.dialogue.length * 10]));
      const cues = buildCues(scenes, { narrationSeconds, sentenceTimings, fps: 30 });
      const expected = course.scenes.flatMap((each) =>
        each.dialogue.map((line) => ({ prefix: EXPECTED_PREFIX[line.speaker], text: line.text })),
      );
      const rebuilt = expected.map(({ prefix }) => ({ prefix, text: "" }));
      let lineIndex = -1;
      let previousEnd = -1;
      cues.forEach((cue) => {
        if (cue.startSeconds !== previousEnd) lineIndex += 1;
        previousEnd = cue.endSeconds;
        const target = rebuilt[lineIndex];
        assert.ok(target && cue.text.startsWith(target.prefix), `${cue.text} should start with ${target?.prefix}`);
        target.text += cue.text.slice(target.prefix.length);
      });
      assert.deepEqual(rebuilt, expected);
      assert.ok(cues.length > expected.length, "some line is long enough to continue over a second cue");
    });
  });
});

describe("dialogueFor", () => {
  const timings = { intro: [{ startSeconds: 0, endSeconds: 1 }] };
  const lessonId = kidsCourseId("elementary", "passwords");

  it("gives a lesson scene its timings", () => {
    const found = dialogueFor(lessonId, "intro", timings);
    assert.equal(found?.scene.id, "intro");
    assert.equal(found?.spans, timings);
  });

  it("gives nothing to an ordinary course, an unknown scene, or a lesson without timings", () => {
    assert.equal(dialogueFor("passwords", "intro", timings), undefined);
    assert.equal(dialogueFor("kids-games", "intro", timings), undefined);
    assert.equal(dialogueFor(lessonId, "nope", timings), undefined);
    assert.equal(dialogueFor(lessonId, "intro", undefined), undefined);
  });
});
