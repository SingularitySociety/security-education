import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { findCourse } from "../packages/course/src/index.ts";
import type { Scene } from "../packages/course/src/index.ts";
import { DRAMA_TIMING, firstSecondsEndFrame, isDramaManifest, layoutDrama } from "../packages/video/src/drama.ts";
import { dramas } from "../packages/video/src/dramas/index.ts";
import { readingProblem } from "../packages/video/src/readings.ts";
import { RINGTONE_ONE_RING_SECONDS, sceneSoundCues } from "../packages/video/src/sfx.ts";
import { withTimeout } from "../packages/video/src/withTimeout.ts";
import { KOTODAMA_CACHE_REVISION, kotodamaCacheName, kotodamaRequest } from "../packages/video/src/kotodama.ts";

const FPS = 30;
const TOLERANCE_SECONDS = 1e-9;
const assertClose = (actual: number | undefined, expected: number): void =>
  assert.ok(actual !== undefined && Math.abs(actual - expected) < TOLERANCE_SECONDS, `${actual} != ${expected}`);

describe("layoutDrama", () => {
  it("rings first, plays the lines in order, stops, then lets the narrator speak", () => {
    const layout = layoutDrama([2, 1], [1.5]);
    assertClose(layout.lines[0]?.startSeconds, DRAMA_TIMING.ringSeconds);
    assertClose(layout.lines[0]?.endSeconds, DRAMA_TIMING.ringSeconds + 2);
    assertClose(layout.lines[1]?.startSeconds, DRAMA_TIMING.ringSeconds + 2 + DRAMA_TIMING.lineGapSeconds);
    const lastLineEnd = layout.lines[1]?.endSeconds ?? 0;
    assertClose(layout.stopSeconds, lastLineEnd + DRAMA_TIMING.stopAfterLastLineSeconds);
    assertClose(layout.narration[0]?.startSeconds, layout.stopSeconds + DRAMA_TIMING.narrationAfterStopSeconds);
    assertClose(layout.durationSeconds, (layout.narration[0]?.endSeconds ?? 0) + DRAMA_TIMING.tailSeconds);
  });

  it("never overlaps two spoken lines", () => {
    const layout = layoutDrama([1.2, 0.4, 3, 0.9], [0.8, 2]);
    [layout.lines, layout.narration].forEach((spans) =>
      spans.slice(1).forEach((span, index) => assert.ok(span.startSeconds > (spans[index]?.endSeconds ?? 0))),
    );
  });

  it("refuses no lines and lengths that are not positive", () => {
    [
      [[], [1]],
      [[1], []],
      [[0], [1]],
      [[1], [-1]],
      [[Number.NaN], [1]],
      [[1], [Number.POSITIVE_INFINITY]],
    ].forEach(([lines = [], narration = []]) => assert.throws(() => layoutDrama(lines, narration)));
  });
});

describe("isDramaManifest", () => {
  const manifest = {
    durationSeconds: 10,
    stopSeconds: 6,
    tracks: { a: "drama/x/a.webm" },
    lines: [{ startSeconds: 2, endSeconds: 3, speaker: "a", text: "t", audio: "drama/x/line-0.wav" }],
    narration: [{ startSeconds: 7, endSeconds: 8, text: "n", audio: "drama/x/narration-0.wav" }],
  };

  it("accepts a manifest", () => {
    assert.ok(isDramaManifest(manifest));
  });

  it("accepts a line that ends exactly at the end of the drama", () => {
    assert.ok(isDramaManifest({ ...manifest, narration: [{ ...manifest.narration[0], endSeconds: 10 }] }));
  });

  it("accepts any manifest laid out by layoutDrama", () => {
    const layout = layoutDrama([2.1, 0.7, 3.4], [1.9, 2.2]);
    const laidOut = {
      durationSeconds: layout.durationSeconds,
      stopSeconds: layout.stopSeconds,
      tracks: { a: "drama/x/a.webm" },
      lines: layout.lines.map((span, index) => ({ ...span, speaker: "a", text: "t", audio: `l-${index}.wav` })),
      narration: layout.narration.map((span, index) => ({ ...span, text: "n", audio: `n-${index}.wav` })),
    };
    assert.ok(isDramaManifest(laidOut));
  });

  it("rejects malformed manifests", () => {
    [
      null,
      [],
      { ...manifest, durationSeconds: "10" },
      { ...manifest, tracks: { a: 1 } },
      { ...manifest, lines: [{ ...manifest.lines[0], speaker: 1 }] },
      { ...manifest, lines: [{ ...manifest.lines[0], endSeconds: 1 }] },
      { ...manifest, narration: [{ ...manifest.narration[0], audio: undefined }] },
      { ...manifest, narration: "x" },
      { ...manifest, durationSeconds: -1, stopSeconds: -2 },
      { ...manifest, durationSeconds: 0 },
      { ...manifest, stopSeconds: 0 },
      { ...manifest, stopSeconds: -1 },
      { ...manifest, stopSeconds: 10 },
      { ...manifest, lines: [] },
      { ...manifest, narration: [] },
      { ...manifest, tracks: { a: "" } },
      { ...manifest, lines: [{ ...manifest.lines[0], audio: "" }] },
      { ...manifest, lines: [{ ...manifest.lines[0], startSeconds: -1 }] },
      { ...manifest, lines: [{ ...manifest.lines[0], endSeconds: 11 }] },
      { ...manifest, narration: [{ ...manifest.narration[0], endSeconds: 10.5 }] },
    ].forEach((value) => assert.equal(isDramaManifest(value), false, JSON.stringify(value)));
  });
});

describe("dramas", () => {
  dramas.forEach((drama) => {
    it(`${drama.courseId}: belongs to a course, and every line has a known actor`, () => {
      assert.ok(findCourse(drama.courseId));
      const actorIds = new Set(drama.actors.map((actor) => actor.id));
      drama.lines.forEach((line) => assert.ok(actorIds.has(line.speaker), line.speaker));
      assert.equal(new Set(drama.actors.map((actor) => actor.side)).size, drama.actors.length);
    });

    it(`${drama.courseId}: each actor's lines are distinct (the avatar timing is looked up by text)`, () => {
      drama.actors.forEach((actor) => {
        const texts = drama.lines.filter((line) => line.speaker === actor.id).map((line) => line.text);
        assert.equal(new Set(texts).size, texts.length, actor.id);
      });
    });

    it(`${drama.courseId}: every narrator reading says its text`, () => {
      drama.narration.forEach((line) => assert.equal(readingProblem(line.text, [line.reading]), undefined, line.text));
    });
  });
});

describe("sceneSoundCues", () => {
  const scenes = findCourse("phone-scams")?.scenes ?? [];
  const sceneOf = (kind: Scene["kind"]): Scene | undefined => scenes.find((scene) => scene.kind === kind);

  it("plays the opening on the first title scene only", () => {
    const title = sceneOf("title");
    assert.ok(title);
    assert.deepEqual(
      sceneSoundCues(title, 0, 300, FPS).map((cue) => cue.effect),
      ["opening"],
    );
    assert.deepEqual(sceneSoundCues(title, 3, 300, FPS), []);
  });

  it("rings once at the start of a phone conversation and chimes once per red flag", () => {
    const call = scenes.find((scene) => scene.kind === "conversation" && scene.channel === "phone");
    assert.ok(call && call.kind === "conversation");
    const cues = sceneSoundCues(call, 4, 600, FPS);
    assert.deepEqual(cues[0], { effect: "ringtone", fromFrame: 0, durationFrames: RINGTONE_ONE_RING_SECONDS * FPS });
    assert.equal(cues.filter((cue) => cue.effect === "red-flag").length, call.redFlags.length);
  });

  it("does not ring for a video call, and plays nothing on a points scene", () => {
    const video = scenes.find((scene) => scene.kind === "conversation" && scene.channel === "video");
    assert.ok(video);
    assert.ok(!sceneSoundCues(video, 5, 600, FPS).some((cue) => cue.effect === "ringtone"));
    const points = sceneOf("points");
    assert.ok(points);
    assert.deepEqual(sceneSoundCues(points, 2, 600, FPS), []);
  });
});

describe("firstSecondsEndFrame", () => {
  const LONG_VIDEO_FRAMES = 10_000;
  it("ends one frame before seconds × fps, because the range end is inclusive", () => {
    assert.equal(firstSecondsEndFrame(1, FPS, LONG_VIDEO_FRAMES), FPS - 1);
    assert.equal(firstSecondsEndFrame(2, FPS, LONG_VIDEO_FRAMES), 2 * FPS - 1);
  });
  it("covers a partial last frame", () => {
    assert.equal(firstSecondsEndFrame(1.01, FPS, LONG_VIDEO_FRAMES), FPS);
  });
  it("never passes the last frame of the video", () => {
    assert.equal(firstSecondsEndFrame(1000, FPS, FPS), FPS - 1);
  });
  it("renders at least the first frame", () => {
    assert.equal(firstSecondsEndFrame(0.001, FPS, LONG_VIDEO_FRAMES), 0);
  });
});

describe("withTimeout", () => {
  const SHORT_MS = 5;
  const LONG_MS = 1000;
  it("returns the value when the work finishes in time", async () => {
    assert.equal(await withTimeout(Promise.resolve("done"), LONG_MS, "fast"), "done");
  });
  it("passes the work's own error through", async () => {
    await assert.rejects(withTimeout(Promise.reject(new Error("boom")), LONG_MS, "failing"), /boom/);
  });
  it("rejects with the context when the work does not settle", async () => {
    const never = new Promise<string>(() => {});
    await assert.rejects(
      withTimeout(never, SHORT_MS, 'elevenlabs "もしもし"'),
      /elevenlabs "もしもし": no answer within 5 ms/,
    );
  });
});

const scoreSeconds = (score: unknown): number | undefined => {
  if (typeof score !== "object" || score === null || !("length" in score)) return undefined;
  const { length } = score;
  if (typeof length !== "object" || length === null || !("seconds" in length)) return undefined;
  return typeof length.seconds === "number" ? length.seconds : undefined;
};

describe("stop sound", () => {
  it("ends before the narrator starts, so it does not cover the first sentence", () => {
    const score: unknown = JSON.parse(
      readFileSync(new URL("../packages/video/sfx/stop.json", import.meta.url), "utf8"),
    );
    const seconds = scoreSeconds(score);
    assert.ok(seconds !== undefined, "stop.json gives its length in seconds");
    assert.ok(seconds <= DRAMA_TIMING.narrationAfterStopSeconds, `stop lasts ${seconds}s`);
  });
});

describe("kotodamaCacheName", () => {
  const body = JSON.stringify(kotodamaRequest("もしもし", "Mikko", "neutral"));
  it("is stable for the same request", () => {
    assert.equal(kotodamaCacheName(body), kotodamaCacheName(body));
    assert.match(kotodamaCacheName(body), /^[0-9a-f]{64}\.mp3$/);
  });
  it("differs when the request differs", () => {
    const other = JSON.stringify(kotodamaRequest("もしもし", "Mikko", "sad"));
    assert.notEqual(kotodamaCacheName(body), kotodamaCacheName(other));
  });
  it("is not the hash of the body alone, so a revision bump invalidates old files", () => {
    assert.ok(KOTODAMA_CACHE_REVISION >= 1);
    const bodyOnly = createHash("sha256").update(body).digest("hex");
    assert.notEqual(kotodamaCacheName(body), `${bodyOnly}.mp3`);
  });
});
