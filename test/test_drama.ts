import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { courseLanguage, findCourse, findVideoCourse } from "../packages/course/src/index.ts";
import type { Scene } from "../packages/course/src/index.ts";
import {
  callStatus,
  DRAMA_LEAD_SECONDS,
  DRAMA_LINE_GAP_SECONDS,
  DRAMA_TIMING,
  dramaFrames,
  firstSecondsEndFrame,
  isDramaManifest,
  layoutDrama,
  senderOf,
  type Drama,
  type DramaChannel,
  type DramaManifest,
} from "../packages/video/src/drama.ts";
import { dramas, englishDramas, findDrama } from "../packages/video/src/dramas/index.ts";
import { readingProblem } from "../packages/video/src/readings.ts";
import {
  DRAMA_RING_START_SECONDS,
  dramaSoundCues,
  NOTIFY_LEAD_SECONDS,
  RINGTONE_ONE_RING_SECONDS,
  sceneSoundCues,
} from "../packages/video/src/sfx.ts";
import { withTimeout } from "../packages/video/src/withTimeout.ts";
import { KOTODAMA_CACHE_REVISION, kotodamaCacheName, kotodamaRequest } from "../packages/video/src/kotodama.ts";

const FPS = 30;
const CHANNELS: DramaChannel[] = ["phone", "video", "message"];
const TOLERANCE_SECONDS = 1e-9;
const assertClose = (actual: number | undefined, expected: number): void =>
  assert.ok(actual !== undefined && Math.abs(actual - expected) < TOLERANCE_SECONDS, `${actual} != ${expected}`);

describe("layoutDrama", () => {
  it("rings first, plays the lines in order, stops, then lets the narrator speak", () => {
    const layout = layoutDrama([2, 1], [1.5], "phone");
    const lead = DRAMA_LEAD_SECONDS.phone;
    assertClose(layout.lines[0]?.startSeconds, lead);
    assertClose(layout.lines[0]?.endSeconds, lead + 2);
    assertClose(layout.lines[1]?.startSeconds, lead + 2 + DRAMA_LINE_GAP_SECONDS.phone);
    const lastLineEnd = layout.lines[1]?.endSeconds ?? 0;
    assertClose(layout.stopSeconds, lastLineEnd + DRAMA_TIMING.stopAfterLastLineSeconds);
    assertClose(layout.narration[0]?.startSeconds, layout.stopSeconds + DRAMA_TIMING.narrationAfterStopSeconds);
    assertClose(layout.durationSeconds, (layout.narration[0]?.endSeconds ?? 0) + DRAMA_TIMING.tailSeconds);
  });

  it("never overlaps two spoken lines, on any channel", () => {
    CHANNELS.forEach((channel) => {
      const layout = layoutDrama([1.2, 0.4, 3, 0.9], [0.8, 2], channel);
      [layout.lines, layout.narration].forEach((spans) =>
        spans.slice(1).forEach((span, index) => assert.ok(span.startSeconds > (spans[index]?.endSeconds ?? 0))),
      );
    });
  });

  it("starts a message sooner than a call, which has to ring first", () => {
    const first = (channel: DramaChannel) => layoutDrama([1], [1], channel).lines[0]?.startSeconds ?? 0;
    assert.ok(first("message") < first("phone"));
    assertClose(first("video"), first("phone"));
  });

  it("refuses no lines and lengths that are not positive", () => {
    [
      [[], [1]],
      [[1], []],
      [[0], [1]],
      [[1], [-1]],
      [[Number.NaN], [1]],
      [[1], [Number.POSITIVE_INFINITY]],
    ].forEach(([lines = [], narration = []]) => assert.throws(() => layoutDrama(lines, narration, "phone")));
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
    const layout = layoutDrama([2.1, 0.7, 3.4], [1.9, 2.2], "message");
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
  [...dramas, ...englishDramas].forEach((drama) => {
    it(`${drama.courseId}: belongs to a course, and every line has a known actor`, () => {
      assert.ok(findVideoCourse(drama.courseId));
      assert.equal(findDrama(drama.courseId), drama);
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
      if (courseLanguage(drama.courseId) === "en")
        drama.narration.forEach((line) => assert.equal(line.reading, line.text));
      else
        drama.narration.forEach((line) =>
          assert.equal(readingProblem(line.text, [line.reading]), undefined, line.text),
        );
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

const sampleDrama = (channel: DramaChannel): Drama => ({
  courseId: "phone-scams",
  channel,
  caption: "再現ドラマ（架空の話です）",
  caller: { name: "+1 (555) 010-0000", detail: "テスト" },
  actors: [
    { id: "scammer", label: "だます人", avatarUrl: "x", side: "left", voices: { elevenlabs: "e", kotodama: "k" } },
    { id: "victim", label: "佐藤さん", avatarUrl: "y", side: "right", voices: { elevenlabs: "e", kotodama: "k" } },
  ],
  lines: [
    { speaker: "scammer", text: "a", emotion: "neutral" },
    { speaker: "victim", text: "b", emotion: "neutral" },
    { speaker: "scammer", text: "c", emotion: "neutral" },
  ],
  narration: [{ text: "n", reading: "" }],
});

const manifestFor = (drama: Drama): DramaManifest => {
  const layout = layoutDrama([1.5, 0.8, 2.2], [1.4], drama.channel);
  return {
    durationSeconds: layout.durationSeconds,
    stopSeconds: layout.stopSeconds,
    tracks: {},
    lines: layout.lines.map((span, index) => ({
      ...span,
      speaker: drama.lines[index]?.speaker ?? "",
      text: drama.lines[index]?.text ?? "",
      audio: `l-${index}.wav`,
    })),
    narration: layout.narration.map((span) => ({ ...span, text: "n", audio: "n.wav" })),
  };
};

describe("callStatus", () => {
  it("says the call or message is arriving before the first line, and ongoing after", () => {
    assert.equal(callStatus("phone", true), "着信中");
    assert.equal(callStatus("phone", false), "通話中");
    assert.match(callStatus("video", false), /ビデオ通話/);
    assert.match(callStatus("message", true), /メッセージ/);
    CHANNELS.forEach((channel) => assert.notEqual(callStatus(channel, true), callStatus(channel, false)));
  });
});

describe("senderOf", () => {
  it("is the actor on the left", () => {
    assert.equal(senderOf(sampleDrama("message"))?.id, "scammer");
  });
});

describe("dramaSoundCues", () => {
  it("rings a call from just after the start until the first line, then stops with a hit", () => {
    const drama = sampleDrama("phone");
    const manifest = manifestFor(drama);
    const [ring, stop] = dramaSoundCues(drama, manifest);
    assert.equal(ring?.effect, "ringtone");
    assertClose(ring?.startSeconds, DRAMA_RING_START_SECONDS);
    assertClose((ring?.startSeconds ?? 0) + (ring?.durationSeconds ?? 0), manifest.lines[0]?.startSeconds ?? 0);
    assert.deepEqual(stop, { effect: "stop", startSeconds: manifest.stopSeconds });
  });

  it("chimes before each message from the sender, never during the line before it", () => {
    const drama = sampleDrama("message");
    const manifest = manifestFor(drama);
    const chimes = dramaSoundCues(drama, manifest).filter((cue) => cue.effect === "notify");
    const messages = manifest.lines.filter((line) => line.speaker === "scammer");
    assert.equal(chimes.length, messages.length);
    chimes.forEach((chime, index) => {
      assertClose(chime.startSeconds, (messages[index]?.startSeconds ?? 0) - NOTIFY_LEAD_SECONDS);
      const previous = manifest.lines.filter((line) => line.endSeconds <= (messages[index]?.startSeconds ?? 0)).at(-1);
      assert.ok(previous === undefined || chime.startSeconds >= previous.endSeconds, "chime over the previous line");
      assert.ok(chime.startSeconds >= 0);
    });
  });

  it("does not ring for a message", () => {
    const drama = sampleDrama("message");
    assert.ok(!dramaSoundCues(drama, manifestFor(drama)).some((cue) => cue.effect === "ringtone"));
  });
});

describe("dramaFrames", () => {
  it("rounds up, so the drama is never cut short", () => {
    assert.equal(dramaFrames(1, FPS), FPS);
    assert.equal(dramaFrames(1.001, FPS), FPS + 1);
  });
});
