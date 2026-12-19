import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { dramas } from "../packages/video/src/dramas/index.ts";
import { isCourseReadings, originalTextOf } from "../packages/video/src/readings.ts";
import { isCommaInsideSpelledNumber } from "../packages/video/src/spelledNumbers.ts";
import { splitSentence } from "../packages/video/src/subtitles.ts";

const commaIndexes = (text: string): number[] => [...text].flatMap((char, index) => (char === "、" ? [index] : []));

const insideAt = (text: string): boolean[] =>
  commaIndexes(text).map((index) => isCommaInsideSpelledNumber([...text], index));

describe("isCommaInsideSpelledNumber", () => {
  it("holds every comma between the digits of a number", () => {
    assert.deepEqual(insideAt("いち、いち、きゅう番です。"), [true, true]);
    assert.deepEqual(insideAt("きゅう、いち、いち、ゼロに相談します。"), [true, true, true]);
    assert.deepEqual(insideAt("ゼロ、いち、にい、さん"), [true, true, true]);
    assert.deepEqual(insideAt("です。いち、はち、はち"), [true, true]);
    assert.deepEqual(insideAt("電話の、シャープ、きゅう、いち、いち、ゼロ"), [false, true, true, true, true]);
  });

  it("lets a comma before or after the number break", () => {
    assert.deepEqual(insideAt("すぐに、いち、いち、ゼロ番です。"), [false, true, true]);
    assert.deepEqual(insideAt("いち、はち、はち番や、窓口です。"), [true, true, false]);
    assert.deepEqual(insideAt("まず、落ち着きます。"), [false]);
    assert.deepEqual(insideAt("さんま、いわし"), [false]);
  });

  it("answers false for anything that is not a comma, and at the edges", () => {
    assert.equal(isCommaInsideSpelledNumber([..."いち。いち"], 2), false);
    assert.equal(isCommaInsideSpelledNumber([..."、いち"], 0), false);
    assert.equal(isCommaInsideSpelledNumber([..."いち、"], 2), false);
    assert.equal(isCommaInsideSpelledNumber([], 0), false);
    assert.equal(isCommaInsideSpelledNumber([..."いち"], -1), false);
  });
});

const READINGS_DIR = path.join(import.meta.dirname, "../packages/video/readings");

const readingSentences = (fileName: string): string[] => {
  const readings: unknown = JSON.parse(readFileSync(path.join(READINGS_DIR, fileName), "utf8"));
  if (!isCourseReadings(readings)) throw new Error(`Malformed readings: ${fileName}`);
  return Object.values(readings).flatMap((utterances) => utterances.map(originalTextOf));
};

const narrationSentences = (): string[] => [
  ...readdirSync(READINGS_DIR)
    .filter((fileName) => fileName.endsWith(".json"))
    .flatMap(readingSentences),
  ...dramas.flatMap((drama) => [...drama.lines, ...drama.narration].map((line) => line.text)),
];

const endsInsideNumber = (text: string, chunks: readonly string[]): boolean => {
  const chars = [...text];
  const ends = chunks
    .slice(0, -1)
    .reduce<number[]>((acc, chunk) => [...acc, (acc.at(-1) ?? 0) + [...chunk].length], []);
  return ends.some((end) => isCommaInsideSpelledNumber(chars, end - 1));
};

describe("subtitle chunks of real narration", () => {
  it("never end between two digits of a spelled-out number", () => {
    const sentences = narrationSentences();
    assert.ok(sentences.some((sentence) => sentence.includes("いち、いち、きゅう")));
    const broken = sentences.filter((sentence) => endsInsideNumber(sentence, splitSentence(sentence)));
    assert.deepEqual(broken, []);
  });
});
