import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { findCourse } from "../packages/course/src/index.ts";
import type { Scene } from "../packages/course/src/index.ts";
import { DRAMA_TIMING, isDramaManifest, layoutDrama } from "../packages/video/src/drama.ts";
import { dramas } from "../packages/video/src/dramas/index.ts";
import { readingProblem } from "../packages/video/src/readings.ts";
import { RINGTONE_ONE_RING_SECONDS, sceneSoundCues } from "../packages/video/src/sfx.ts";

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
