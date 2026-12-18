import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { courses, englishCourses, kidsCourses, type Course, type KidsCourse } from "@security-education/course";
import { itemRevealFrame, revealFrame } from "../packages/video/src/reveal.ts";
import { breakAtDots } from "../packages/video/src/breakAtDots.ts";

const EXPECTED_ITEMS_AT_ONCE = [
  "en-fake-job-offers:tell-someone",
  "en-boss-impersonation:approval-gaps",
  "en-smishing:after-fake-app",
  "en-phone-scams:after-remote-stop",
  "en-phone-scams:after-remote-fix",
  "en-phishing:after-open",
  "en-phishing:after-input",
  "en-fake-billing:after-paying",
  "en-ai-voice-impersonation:after",
  "en-investment-romance-scams:already-helped",
  "en-investment-romance-scams:after-money",
  "en-fake-job-offers:after-steps",
  "en-fake-police:after-money",
  "en-fake-police:after-info",
  "en-shopping-site-scams:after",
  "en-shopping-site-scams:after-info",
  "en-boss-impersonation:if-paid",
  "en-protect-parents:after",
  "en-protect-parents:contacts",
  "en-chat-impersonation:report",
  "en-consent-phishing:after",
  "en-consent-phishing:contacts",
  "en-realtime-phishing:after-signs",
  "en-realtime-phishing:after-input",
  "en-realtime-phishing:evidence",
  "en-p2p-trade-scams:after",
  "en-payroll-takeover:after-damage",
  "en-financial-support-takeover:after",
  "en-financial-support-takeover:contacts",
  "en-support-desk-identity:record",
];

const COUNTS = [1, 2, 3, 5];
const NARRATION_FRAMES = [0, 1, 90, 1234, 30 * 60];
const grid = COUNTS.flatMap((count) =>
  NARRATION_FRAMES.flatMap((narrationFrames) =>
    Array.from({ length: count }, (_, index) => ({ count, narrationFrames, index })),
  ),
);

const flaggedScenes = (list: readonly (Course | KidsCourse)[]): string[] =>
  list.flatMap((course) =>
    course.scenes
      .filter((scene) => (scene.kind === "flow" || scene.kind === "points") && scene.itemsAtOnce)
      .map((scene) => `${course.id}:${scene.id}`),
  );

describe("itemRevealFrame", () => {
  it("shows every item of a flagged slide from the first frame", () => {
    grid.forEach(({ count, narrationFrames, index }) =>
      assert.equal(itemRevealFrame({ itemsAtOnce: true }, index, count, narrationFrames), 0),
    );
  });

  it("keeps the step-by-step timing on every other slide", () => {
    grid.forEach(({ count, narrationFrames, index }) =>
      assert.equal(itemRevealFrame({}, index, count, narrationFrames), revealFrame(index, count, narrationFrames)),
    );
  });
});

describe("which slides show every item at once", () => {
  it("is exactly the English after-harm slides", () => {
    assert.deepEqual(flaggedScenes(englishCourses).sort(), [...EXPECTED_ITEMS_AT_ONCE].sort());
  });

  it("is none of the Japanese or kids slides", () => {
    assert.deepEqual(flaggedScenes(courses), []);
    assert.deepEqual(flaggedScenes(kidsCourses), []);
  });
});

describe("breakAtDots", () => {
  it("adds a break chance after each dot inside a long address", () => {
    assert.equal(breakAtDots("ReportFraud.ftc.gov"), "ReportFraud.\u200Bftc.\u200Bgov");
    assert.equal(
      breakAtDots("Save proof. ReportFraud.ftc.gov, ic3.gov, state AG"),
      "Save proof. ReportFraud.\u200Bftc.\u200Bgov, ic3.gov, state AG",
    );
    assert.equal(breakAtDots("abcdefgh.com"), "abcdefgh.\u200Bcom");
  });

  it("keeps short addresses, sentence dots, decimals, Japanese text and empty strings whole", () => {
    [
      "abcdefg.com",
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
