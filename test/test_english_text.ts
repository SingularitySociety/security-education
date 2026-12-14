import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ENGLISH_MAX_CUE_CHARS, englishSentences, splitEnglishSentence } from "../packages/video/src/englishText.ts";
import { englishCourses } from "../packages/course/src/index.ts";

describe("englishSentences", () => {
  it("splits after . ! ? followed by a space", () => {
    assert.deepEqual(englishSentences("Hang up. Is it real? Call back!"), ["Hang up.", "Is it real?", "Call back!"]);
  });

  it("keeps a closing quote with its sentence", () => {
    assert.deepEqual(englishSentences('He said, "Pay now." Then he hung up.'), [
      'He said, "Pay now."',
      "Then he hung up.",
    ]);
  });

  it("does not split inside a domain or a price", () => {
    assert.deepEqual(englishSentences("Go to ReportFraud.ftc.gov today. It cost $4.95."), [
      "Go to ReportFraud.ftc.gov today.",
      "It cost $4.95.",
    ]);
  });

  it("handles empty, blank and unterminated text", () => {
    assert.deepEqual(englishSentences(""), []);
    assert.deepEqual(englishSentences("   "), []);
    assert.deepEqual(englishSentences("No full stop"), ["No full stop"]);
    assert.deepEqual(englishSentences("  One.   Two.  "), ["One.", "Two."]);
  });

  it("loses no text of any English course", () => {
    englishCourses.forEach((course) =>
      course.scenes.forEach((scene) => {
        const sentences = englishSentences(scene.narration);
        assert.equal(sentences.join(" "), scene.narration.trim().replace(/\s+/gu, " "), `${course.id}/${scene.id}`);
      }),
    );
  });
});

describe("splitEnglishSentence", () => {
  it("leaves a short sentence whole", () => {
    assert.deepEqual(splitEnglishSentence("Hang up and call back."), ["Hang up and call back."]);
  });

  it("breaks after a comma before breaking between words", () => {
    assert.deepEqual(splitEnglishSentence("First, stop. Then think about it carefully.", 20), [
      "First, stop.",
      "Then think about it",
      "carefully.",
    ]);
  });

  it("never cuts a word, even one longer than the limit", () => {
    assert.deepEqual(splitEnglishSentence("see supercalifragilistic now", 10), ["see", "supercalifragilistic", "now"]);
  });

  it("keeps every word in order and within the limit when words fit", () => {
    const sentence = Array.from({ length: 60 }, (_, i) => `word${i}${i % 7 === 0 ? "," : ""}`).join(" ");
    const chunks = splitEnglishSentence(sentence);
    assert.equal(chunks.join(" "), sentence);
    chunks.forEach((chunk) => assert.ok(chunk.length <= ENGLISH_MAX_CUE_CHARS, chunk));
  });

  it("returns nothing for blank input", () => {
    assert.deepEqual(splitEnglishSentence(""), []);
    assert.deepEqual(splitEnglishSentence("  "), []);
  });
});
