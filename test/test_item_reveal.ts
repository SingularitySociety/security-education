import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { englishCourses, courses } from "@security-education/course";
import { itemRevealFrame, revealFrame, showsEveryItemAtOnce } from "../packages/video/src/reveal.ts";
import { breakAtDots } from "../packages/video/src/breakAtDots.ts";

const AFTER_IDS = ["after", "after-paying", "after-input", "after-money", "contacts"];
const OTHER_IDS = ["story", "signs", "afterword", "aftermath", "second-harm", "my-contacts", "contacts-2", ""];
const COUNTS = [1, 2, 3, 5];
const NARRATION_FRAMES = [0, 1, 90, 1234, 30 * 60];

const grid = (ids: readonly string[]) =>
  ids.flatMap((sceneId) =>
    COUNTS.flatMap((count) =>
      NARRATION_FRAMES.flatMap((narrationFrames) =>
        Array.from({ length: count }, (_, index) => ({ sceneId, count, narrationFrames, index })),
      ),
    ),
  );

describe("itemRevealFrame", () => {
  it("shows every item of an English after-harm slide from the first frame", () => {
    grid(AFTER_IDS).forEach(({ sceneId, count, narrationFrames, index }) =>
      assert.equal(itemRevealFrame("en", sceneId, index, count, narrationFrames), 0),
    );
  });

  it("keeps the step-by-step timing on other English slides", () => {
    grid(OTHER_IDS).forEach(({ sceneId, count, narrationFrames, index }) =>
      assert.equal(
        itemRevealFrame("en", sceneId, index, count, narrationFrames),
        revealFrame(index, count, narrationFrames),
      ),
    );
  });

  it("never changes Japanese timing, whatever the scene id", () => {
    grid([...AFTER_IDS, ...OTHER_IDS]).forEach(({ sceneId, count, narrationFrames, index }) =>
      assert.equal(
        itemRevealFrame("ja", sceneId, index, count, narrationFrames),
        revealFrame(index, count, narrationFrames),
      ),
    );
  });

  it("matches at least one flow or points slide in the English courses, and none in Japanese ones", () => {
    const listScenes = (list: typeof courses) =>
      list.flatMap((course) => course.scenes.filter((scene) => scene.kind === "flow" || scene.kind === "points"));
    assert.ok(listScenes(englishCourses).some((scene) => showsEveryItemAtOnce("en", scene.id)));
    assert.ok(listScenes(courses).every((scene) => !showsEveryItemAtOnce("ja", scene.id)));
  });
});

describe("breakAtDots", () => {
  it("adds a break chance after each dot inside a long address", () => {
    assert.equal(breakAtDots("ReportFraud.ftc.gov"), "ReportFraud.\u200Bftc.\u200Bgov");
    assert.equal(
      breakAtDots("Save proof. ReportFraud.ftc.gov, ic3.gov, state AG"),
      "Save proof. ReportFraud.\u200Bftc.\u200Bgov, ic3.gov, state AG",
    );
    assert.equal(breakAtDots("IdentityTheft.gov"), "IdentityTheft.\u200Bgov");
  });

  it("keeps short addresses, sentence dots, decimals, Japanese text and empty strings whole", () => {
    [
      "ic3.gov",
      "Report at ic3.gov",
      "Stop. Call the bank.",
      "Wait 1.5 hours",
      "銀行に連絡する。",
      "",
      "...",
      "e.g. this",
    ].forEach((text) => assert.equal(breakAtDots(text), text));
  });

  it("only ever inserts zero-width spaces", () => {
    ["ReportFraud.ftc.gov", "a.b.c.d", "verylongname.example.com", "1.a", "no dots"].forEach((text) =>
      assert.equal(breakAtDots(text).replaceAll("\u200B", ""), text),
    );
  });
});
