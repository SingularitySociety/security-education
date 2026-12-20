import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { senderOf, type Drama } from "../packages/video/src/drama.ts";
import {
  captionTextWidthEm,
  DRAMA_COLUMN_FLEX,
  estimatedLineCount,
  textWidthEm,
} from "../packages/video/src/dramaColumn.ts";
import { dramas, englishDramas } from "../packages/video/src/dramas/index.ts";
import { VIDEO_LABELS } from "../packages/video/src/labels.ts";

// The layout was checked by rendering a two-line message; a longer caption needs a new render check first.
const MAX_CAPTION_TEXT_LINES = 2;
const PERCENT = 100;

const fractionOf = (percent: string): number => Number(percent.replace("%", "")) / PERCENT;
const messageWidthEm = (language: "ja" | "en"): number =>
  captionTextWidthEm(fractionOf(VIDEO_LABELS[language].messageMaxWidth));

type CaptionCase = { courseId: string; text: string; lines: number };

const messageCases = (drama: Drama, language: "ja" | "en"): CaptionCase[] =>
  drama.channel !== "message"
    ? []
    : drama.lines
        .filter((line) => line.speaker === senderOf(drama)?.id)
        .map((line) => ({
          courseId: drama.courseId,
          text: line.text,
          lines: estimatedLineCount(line.text, messageWidthEm(language)),
        }));

const editions: { language: "ja" | "en"; list: readonly Drama[] }[] = [
  { language: "ja", list: dramas },
  { language: "en", list: englishDramas },
];
const allMessageCases = editions.flatMap(({ language, list }) => list.flatMap((d) => messageCases(d, language)));

describe("drama page column", () => {
  it("never lets the caption box shrink below its text", () => {
    assert.equal(DRAMA_COLUMN_FLEX.caption.flexShrink, 0);
  });

  it("lets the portrait frames give way instead, down from their full height", () => {
    assert.equal(DRAMA_COLUMN_FLEX.panels.minHeight, 0);
    assert.equal(DRAMA_COLUMN_FLEX.actorColumn.minHeight, 0);
    assert.equal(DRAMA_COLUMN_FLEX.actorFrame.minHeight, 0);
    assert.match(DRAMA_COLUMN_FLEX.actorFrame.flex, /^0 1 \d+px$/);
  });

  it("has wrapped message lines to keep inside the box (the case is real)", () => {
    assert.ok(allMessageCases.some((c) => c.lines > 1));
  });

  it("keeps every message line short enough for the rendered-and-checked layout", () => {
    const tooLong = allMessageCases.filter((c) => c.lines > MAX_CAPTION_TEXT_LINES);
    assert.deepEqual(tooLong, []);
  });
});

describe("estimatedLineCount", () => {
  it("counts full-width characters as one em and others as less", () => {
    assert.equal(estimatedLineCount("あいう", 3), 1);
    assert.equal(estimatedLineCount("あいうえ", 3), 2);
    assert.equal(estimatedLineCount("abcde", 3), 1);
  });

  it("measures text width in ems", () => {
    assert.equal(textWidthEm(""), 0);
    assert.equal(textWidthEm("あい"), 2);
  });

  it("is one line for empty text and rejects a box with no width", () => {
    assert.equal(estimatedLineCount("", 10), 1);
    assert.throws(() => estimatedLineCount("あ", 0));
    assert.throws(() => estimatedLineCount("あ", -1));
  });

  it("finds a Japanese message line of the reported length wraps to two lines", () => {
    assert.equal(
      estimatedLineCount("まあ、先輩も悪気はないから。気にしないのがいちばんだよ。", messageWidthEm("ja")),
      2,
    );
    assert.equal(estimatedLineCount("お疲れさま。グループ作成ありがとう。", messageWidthEm("ja")), 1);
  });
});

describe("captionTextWidthEm", () => {
  it("narrows with the box and stays positive for the widths in use", () => {
    assert.ok(captionTextWidthEm(1) > captionTextWidthEm(fractionOf(VIDEO_LABELS.ja.messageMaxWidth)));
    assert.ok(captionTextWidthEm(fractionOf(VIDEO_LABELS.ja.messageMaxWidth)) > 0);
  });
});
