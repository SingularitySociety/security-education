import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { actorProviderFor, narratorEngineFor, parseDramaArgs } from "../packages/video/src/dramaOptions.ts";
import { parsePublishArgs, remakeCommand } from "../packages/video/src/remakeHints.ts";
import { retagAdvice, VIDEO_EDITIONS } from "../packages/video/src/videoEditions.ts";
import { courses, englishCourses, ENGLISH_VIDEO_TAG, VIDEO_RELEASE_TAG } from "../packages/course/src/index.ts";

describe("parseDramaArgs", () => {
  it("defaults to ElevenLabs and keeps each id once, in order", () => {
    assert.deepEqual(parseDramaArgs(["a", "b", "a"]), { courseIds: ["a", "b"], provider: "elevenlabs" });
    assert.deepEqual(parseDramaArgs([]), { courseIds: [], provider: "elevenlabs" });
  });

  it("reads --kotodama and --mock, with --mock winning", () => {
    assert.equal(parseDramaArgs(["x", "--kotodama"]).provider, "kotodama");
    assert.equal(parseDramaArgs(["--mock", "x"]).provider, "mock");
    assert.equal(parseDramaArgs(["--kotodama", "--mock"]).provider, "mock");
  });

  it("stops on a mistyped flag before any voice is made", () => {
    assert.throws(() => parseDramaArgs(["x", "--mok"]), /Unknown option: --mok/);
    assert.throws(() => parseDramaArgs(["--"]), /Unknown option/);
  });
});

describe("voice engines for a drama", () => {
  it("never gives an English actor Kotodama", () => {
    assert.equal(actorProviderFor("en", "kotodama"), "elevenlabs");
    assert.equal(actorProviderFor("ja", "kotodama"), "kotodama");
    assert.equal(actorProviderFor("en", "mock"), "mock");
    assert.equal(actorProviderFor("en", "elevenlabs"), "elevenlabs");
  });

  it("keeps a mock English narrator offline, and Japanese narrators local", () => {
    assert.equal(narratorEngineFor("en", "mock"), "mock");
    assert.equal(narratorEngineFor("en", "elevenlabs"), "elevenlabs");
    assert.equal(narratorEngineFor("en", "kotodama"), "elevenlabs");
    (["mock", "elevenlabs", "kotodama"] as const).forEach((provider) =>
      assert.equal(narratorEngineFor("ja", provider), "kokoro"),
    );
  });
});

describe("remakeCommand", () => {
  it("names the one course, and Kotodama only for Japanese dramas", () => {
    assert.equal(remakeCommand("voice", "en-smishing"), "yarn video:voice en-smishing");
    assert.equal(remakeCommand("drama", "en-smishing"), "yarn video:drama en-smishing");
    assert.equal(remakeCommand("drama", "smishing"), "yarn video:drama smishing --kotodama");
    assert.equal(remakeCommand("render", "smishing"), "yarn video:render smishing");
  });
});

describe("parsePublishArgs", () => {
  it("publishes Japanese by default, and English only when asked", () => {
    assert.deepEqual(parsePublishArgs([]), ["ja"]);
    assert.deepEqual(parsePublishArgs(["en"]), ["en"]);
    assert.deepEqual(parsePublishArgs(["en", "ja", "en"]), ["ja", "en"]);
  });

  it("stops on anything else", () => {
    assert.throws(() => parsePublishArgs(["english"]), /Unknown edition: english/);
    assert.throws(() => parsePublishArgs(["ja", ""]), /Unknown edition/);
  });
});

describe("video editions", () => {
  it("publishes every Japanese course under the Japanese tag and every English one under the English tag", () => {
    assert.deepEqual(
      VIDEO_EDITIONS.ja.courses.map((course) => course.id),
      courses.map((course) => course.id),
    );
    assert.deepEqual(
      VIDEO_EDITIONS.en.courses.map((course) => course.id),
      englishCourses.map((course) => course.id),
    );
    assert.equal(VIDEO_EDITIONS.ja.tag, VIDEO_RELEASE_TAG);
    assert.equal(VIDEO_EDITIONS.en.tag, ENGLISH_VIDEO_TAG);
  });

  it("re-tags a whole edition: subtitles for all its courses, then publish that edition", () => {
    const english = retagAdvice("en");
    assert.match(english, /new ENGLISH_VIDEO_TAG/);
    englishCourses.forEach((course) => assert.match(english, new RegExp(`video:subtitles [^\`]*\\b${course.id}\\b`)));
    assert.match(english, /`yarn video:publish en`/);
    assert.equal(
      retagAdvice("ja"),
      "Set a new VIDEO_RELEASE_TAG in packages/course/src/index.ts, run `yarn video:subtitles`, then `yarn video:publish`.",
    );
  });
});
