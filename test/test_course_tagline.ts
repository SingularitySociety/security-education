import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { courseTagline } from "../packages/course/src/courseTagline.ts";
import { videoCourses } from "../packages/course/src/index.ts";
import type { Course, Scene } from "../packages/course/src/types.ts";

const titleCard = (title: string, subtitle: string): Scene => ({
  id: "intro",
  kind: "title",
  title,
  subtitle,
  narration: "n",
});
const pointsScene: Scene = { id: "p", kind: "points", heading: "h", points: ["a"], narration: "n" };

const courseWith = (title: string, scenes: Scene[]): Course => ({
  id: "c",
  title,
  summary: "まとめの一文",
  scenes,
  questionPool: [],
});

describe("courseTagline", () => {
  it("uses the title card's subtitle when it says something besides the title", () => {
    assert.equal(courseTagline(courseWith("題名", [titleCard("題名", "ひとこと")])), "ひとこと");
  });

  it("uses the title card's title when the subtitle is the course title", () => {
    assert.equal(courseTagline(courseWith("題名", [titleCard("問いかけ", "題名")])), "問いかけ");
  });

  it("uses the title card's title when the subtitle only extends the course title", () => {
    assert.equal(courseTagline(courseWith("題名", [titleCard("問いかけ", "題名を見直す")])), "問いかけ");
  });

  it("falls back to the summary when both lines of the card repeat the title, or there is no title card", () => {
    assert.equal(courseTagline(courseWith("題名", [titleCard("題名", "題名")])), "まとめの一文");
    assert.equal(courseTagline(courseWith("題名", [pointsScene])), "まとめの一文");
    assert.equal(courseTagline(courseWith("題名", [])), "まとめの一文");
  });

  it("skips a blank line on the title card", () => {
    assert.equal(courseTagline(courseWith("題名", [titleCard("問いかけ", "")])), "問いかけ");
    assert.equal(courseTagline(courseWith("題名", [titleCard("問いかけ", " ")])), "問いかけ");
    assert.equal(courseTagline(courseWith("題名", [titleCard("", "題名")])), "まとめの一文");
  });

  it("never repeats the title for any published course", () => {
    const repeating = videoCourses.filter((course) => courseTagline(course).includes(course.title)).map((c) => c.id);
    assert.deepEqual(repeating, []);
  });
});
