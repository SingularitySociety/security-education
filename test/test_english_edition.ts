import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  courseLanguage,
  courses,
  ENGLISH_COURSE_PREFIX,
  ENGLISH_VIDEO_TAG,
  englishCourses,
  findVideoCourse,
  isSafeReleaseTag,
  selectCourses,
  subtitleFileName,
  VIDEO_RELEASE_TAG,
  videoCourses,
  videoUrl,
} from "../packages/course/src/index.ts";

describe("courseLanguage", () => {
  it("reads English only from the en- prefix", () => {
    assert.equal(courseLanguage("en-smishing"), "en");
    assert.equal(courseLanguage("smishing"), "ja");
    assert.equal(courseLanguage(""), "ja");
    assert.equal(courseLanguage("english"), "ja");
    assert.equal(courseLanguage("EN-smishing"), "ja");
  });

  it("matches the list each course is in", () => {
    courses.forEach((course) => assert.equal(courseLanguage(course.id), "ja", course.id));
    englishCourses.forEach((course) => assert.equal(courseLanguage(course.id), "en", course.id));
  });

  it("gives every English course a Japanese original", () => {
    englishCourses.forEach((course) => {
      const original = course.id.slice(ENGLISH_COURSE_PREFIX.length);
      assert.ok(
        courses.some((japanese) => japanese.id === original),
        course.id,
      );
    });
  });

  it("keeps every video course id unique", () => {
    assert.equal(new Set(videoCourses.map((course) => course.id)).size, videoCourses.length);
  });
});

describe("English video addresses", () => {
  it("puts English videos and subtitles under their own tag", () => {
    assert.ok(isSafeReleaseTag(ENGLISH_VIDEO_TAG));
    assert.notEqual(ENGLISH_VIDEO_TAG, VIDEO_RELEASE_TAG);
    assert.equal(videoUrl("en-smishing"), `https://security-videos.receptron.org/${ENGLISH_VIDEO_TAG}/en-smishing.mp4`);
    assert.equal(subtitleFileName("en-smishing", "vtt"), `subtitles/${ENGLISH_VIDEO_TAG}/en-smishing.vtt`);
    assert.equal(videoUrl("smishing"), `https://security-videos.receptron.org/${VIDEO_RELEASE_TAG}/smishing.mp4`);
  });

  it("finds courses of both languages for the video", () => {
    assert.equal(findVideoCourse("en-smishing")?.id, "en-smishing");
    assert.equal(findVideoCourse("smishing")?.id, "smishing");
    assert.equal(findVideoCourse("en-nothing"), undefined);
  });
});

describe("selectCourses", () => {
  const a = { id: "a", title: "", summary: "", scenes: [], questionPool: [] };
  const b = { ...a, id: "b" };
  const enA = { ...a, id: "en-a" };

  it("uses the defaults when nothing is named", () => {
    assert.deepEqual(selectCourses([], [a, b], [a, b, enA]), [a, b]);
  });

  it("returns exactly the named courses, English ones included", () => {
    assert.deepEqual(selectCourses(["en-a"], [a, b], [a, b, enA]), [enA]);
    assert.deepEqual(selectCourses(["b", "a"], [a, b], [a, b, enA]), [a, b]);
  });

  it("stops on an id it does not know", () => {
    assert.throws(() => selectCourses(["a", "zzz"], [a], [a]), /Unknown course id: zzz/);
    assert.throws(() => selectCourses([""], [a], [a]), /Unknown course id/);
  });
});
