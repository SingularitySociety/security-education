import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildCues,
  dramaCues,
  formatSrt,
  formatVtt,
  isSentenceTimings,
  MAX_CUE_CHARS,
  splitSentence,
} from "../packages/video/src/subtitles.ts";
import { SCENE_LEAD_IN_FRAMES, sceneFramesFor } from "../packages/video/src/voice.ts";

const FPS = 30;
const LEAD_IN_SECONDS = SCENE_LEAD_IN_FRAMES / FPS;
const charCount = (text: string): number => [...text].length;
const TOLERANCE_SECONDS = 1e-9;
const assertClose = (actual: number | undefined, expected: number): void =>
  assert.ok(actual !== undefined && Math.abs(actual - expected) < TOLERANCE_SECONDS, `${actual} != ${expected}`);

describe("splitSentence", () => {
  it("keeps a short sentence whole", () => {
    assert.deepEqual(splitSentence("偽のショートメールに注意しましょう。"), ["偽のショートメールに注意しましょう。"]);
  });

  it("splits after punctuation and packs pieces up to the limit", () => {
    assert.deepEqual(splitSentence("あいう、えお。かきく、けこ。", 8), ["あいう、えお。", "かきく、けこ。"]);
  });

  it("cuts a piece with no punctuation at the limit", () => {
    assert.deepEqual(splitSentence("あいうえおかきくけ", 4), ["あいうえ", "おかきく", "け"]);
  });

  it("keeps closing punctuation together instead of starting a chunk with it", () => {
    assert.deepEqual(splitSentence("「あいう。」えお", 6), ["「あいう。」", "えお"]);
  });

  it("joins back to the original sentence and respects the limit, for any input", () => {
    const alphabet = ["あ", "い", "、", "。", "」", "A", " "];
    Array.from({ length: 500 }, (_, seed) => seed).forEach((seed) => {
      const length = (seed * 7) % 90;
      const sentence = Array.from({ length }, (_, i) => alphabet[(seed * 31 + i * 17) % alphabet.length]).join("");
      const normalized = sentence.replace(/\s+/gu, " ").trim();
      const limit = (seed % 12) + 1;
      const chunks = splitSentence(sentence, limit);
      assert.equal(chunks.join(""), normalized, `seed ${seed}`);
      chunks.forEach((chunk) => assert.ok(charCount(chunk) <= limit && charCount(chunk) > 0, `seed ${seed}`));
    });
  });

  it("returns nothing for an empty or blank sentence", () => {
    assert.deepEqual(splitSentence(""), []);
    assert.deepEqual(splitSentence("  "), []);
  });
});

describe("buildCues", () => {
  const scenes = [
    { id: "intro", sentences: ["はじめます。", "よろしく。"] },
    { id: "end", sentences: ["おわり。"] },
  ];
  const timing = {
    narrationSeconds: { intro: 3, end: 1 },
    sentenceTimings: {
      intro: [
        { startSeconds: 0, endSeconds: 1 },
        { startSeconds: 1.5, endSeconds: 3 },
      ],
      end: [{ startSeconds: 0, endSeconds: 1 }],
    },
    fps: FPS,
  };

  it("places each sentence after the scene's lead-in, scenes back to back", () => {
    const cues = buildCues(scenes, timing);
    const secondSceneStart = sceneFramesFor(3, FPS) / FPS;
    assert.deepEqual(
      cues.map((cue) => cue.text),
      ["はじめます。", "よろしく。", "おわり。"],
    );
    assertClose(cues[0]?.startSeconds, LEAD_IN_SECONDS);
    assertClose(cues[1]?.endSeconds, LEAD_IN_SECONDS + 3);
    assertClose(cues[2]?.startSeconds, secondSceneStart + LEAD_IN_SECONDS);
  });

  it("starts the first scene at firstFrame, after an opening drama", () => {
    const firstFrame = 95;
    const shifted = buildCues(scenes, timing, firstFrame);
    const plain = buildCues(scenes, timing);
    shifted.forEach((cue, index) => {
      assertClose(cue.startSeconds, (plain[index]?.startSeconds ?? 0) + firstFrame / FPS);
      assertClose(cue.endSeconds, (plain[index]?.endSeconds ?? 0) + firstFrame / FPS);
    });
  });

  it("shares a long sentence's time between its chunks by length", () => {
    const long = "あ".repeat(MAX_CUE_CHARS) + "い".repeat(MAX_CUE_CHARS);
    const cues = buildCues([{ id: "s", sentences: [long] }], {
      narrationSeconds: { s: 4 },
      sentenceTimings: { s: [{ startSeconds: 0, endSeconds: 4 }] },
      fps: FPS,
    });
    assert.equal(cues.length, 2);
    assertClose(cues[0]?.endSeconds, cues[1]?.startSeconds ?? Number.NaN);
    assertClose(cues[0]?.endSeconds, LEAD_IN_SECONDS + 2);
    assertClose(cues[1]?.endSeconds, LEAD_IN_SECONDS + 4);
  });

  it("refuses timings that do not match the sentences", () => {
    assert.throws(
      () => buildCues([{ id: "intro", sentences: ["一。"] }], timing),
      /intro has 1 sentences but 2 timings/,
    );
    assert.throws(() => buildCues([{ id: "missing", sentences: ["一。"] }], timing), /No sentence timings/);
    const noDuration = { ...timing, narrationSeconds: {} };
    assert.throws(() => buildCues(scenes, noDuration), /No narration duration/);
  });
});

describe("formatSrt and formatVtt", () => {
  const cues = [
    { startSeconds: 0.4, endSeconds: 3661.2345, text: "一行目" },
    { startSeconds: 3662, endSeconds: 3663, text: "A&B <c>" },
  ];

  it("writes numbered SRT cues with comma milliseconds", () => {
    assert.equal(
      formatSrt(cues),
      "1\n00:00:00,400 --> 01:01:01,235\n一行目\n\n2\n01:01:02,000 --> 01:01:03,000\nA&B <c>\n",
    );
  });

  it("writes WebVTT with a header, dot milliseconds, and escaped markup", () => {
    assert.equal(
      formatVtt(cues),
      "WEBVTT\n\n00:00:00.400 --> 01:01:01.235\n一行目\n\n01:01:02.000 --> 01:01:03.000\nA&amp;B &lt;c>\n",
    );
  });

  it("writes only the header when there are no cues", () => {
    assert.equal(formatSrt([]), "");
    assert.equal(formatVtt([]), "WEBVTT\n");
  });
});

describe("isSentenceTimings", () => {
  it("accepts spans that move forward", () => {
    assert.ok(isSentenceTimings({ a: [{ startSeconds: 0, endSeconds: 1 }], b: [] }));
  });

  it("rejects malformed values", () => {
    [
      null,
      [],
      "x",
      { a: "x" },
      { a: [{ startSeconds: 1, endSeconds: 1 }] },
      { a: [{ startSeconds: -1, endSeconds: 1 }] },
      { a: [{ startSeconds: 0 }] },
      { a: [null] },
      { a: [{ startSeconds: 0, endSeconds: Infinity }] },
      { a: [{ startSeconds: Infinity, endSeconds: Infinity }] },
      { a: [{ startSeconds: 0, endSeconds: NaN }] },
      JSON.parse('{"a":[{"startSeconds":0,"endSeconds":1e309}]}'),
    ].forEach((value) => assert.equal(isSentenceTimings(value), false, JSON.stringify(value)));
  });
});

describe("dramaCues", () => {
  const manifest = {
    durationSeconds: 10,
    stopSeconds: 6,
    tracks: {},
    lines: [
      { startSeconds: 2, endSeconds: 3, speaker: "caller", text: "もしもし。", audio: "a" },
      { startSeconds: 3.5, endSeconds: 4, speaker: "sato", text: "はい。", audio: "b" },
    ],
    narration: [{ startSeconds: 7, endSeconds: 9, text: "ちょっと待って。", audio: "c" }],
  };

  it("names who speaks each line, at the time it is spoken, then the narration", () => {
    const cues = dramaCues(manifest, { caller: "男", sato: "佐藤さん" });
    assert.deepEqual(
      cues.map((cue) => [cue.startSeconds, cue.endSeconds, cue.text]),
      [
        [2, 3, "男：もしもし。"],
        [3.5, 4, "佐藤さん：はい。"],
        [7, 9, "ちょっと待って。"],
      ],
    );
  });

  it("leaves a line without a known speaker unlabelled", () => {
    assert.equal(dramaCues(manifest, {})[0]?.text, "もしもし。");
  });

  it("keeps every cue within the drama, before the course's own subtitles", () => {
    dramaCues(manifest, { caller: "男".repeat(MAX_CUE_CHARS) }).forEach((cue) =>
      assert.ok(cue.endSeconds <= manifest.durationSeconds && [...cue.text].length <= MAX_CUE_CHARS),
    );
  });
});
