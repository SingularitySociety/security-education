import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  allDramaCaptionCases,
  captionFor,
  captionRows,
  pageRowsFor,
  type DramaCaptionCase,
} from "../packages/video/src/dramaCaptionCases.ts";
import {
  breakTokens,
  captionTextWidthEm,
  DRAMA_GEOMETRY,
  estimatedLineCount,
  MIN_VISIBLE_PORTRAIT_PX,
  packedRowCount,
  percentFraction,
  portraitRoomPx,
  textWidthEm,
} from "../packages/video/src/dramaColumn.ts";
import {
  dramaLayoutProblems,
  parseDramaLayoutLog,
  DRAMA_LAYOUT_LOG_PREFIX,
  type DramaLayoutMeasure,
} from "../packages/video/src/dramaLayoutCheck.ts";
import { findDrama } from "../packages/video/src/dramas/index.ts";
import { VIDEO_LABELS } from "../packages/video/src/labels.ts";
import {
  actorFrameStyle,
  captionStyle,
  messageStyle,
  panelsStyle,
} from "../packages/video/src/scenes/dramaSceneStyles.ts";

const PANEL_STATES = [false, true].flatMap((speaking) =>
  [false, true].flatMap((stopped) => (["left", "right"] as const).map((side) => ({ side, speaking, stopped }))),
);
const FLEX_BASIS = /^0 1 (\d+)px$/;
const jaMessageWidthEm = captionTextWidthEm(percentFraction(VIDEO_LABELS.ja.messageMaxWidth), true);

const roomOf = (dramaCase: DramaCaptionCase): number => {
  const drama = findDrama(dramaCase.courseId);
  assert.ok(drama, `unknown drama ${dramaCase.courseId}`);
  return portraitRoomPx(pageRowsFor(drama, dramaCase));
};

describe("drama scene styles", () => {
  it("never let a caption box, spoken or message, shrink below its text", () => {
    assert.equal(captionStyle.flexShrink, 0);
    ["78%", "100%"].forEach((width) => assert.equal(messageStyle(width).flexShrink, 0));
  });

  it("let the portraits give way: no fixed height, a positive basis up to the maximum, no content floor", () => {
    assert.equal(panelsStyle.minHeight, 0);
    PANEL_STATES.forEach((state) => {
      const frame = actorFrameStyle(state);
      assert.equal(frame.height, undefined);
      assert.equal(frame.minHeight, 0);
      const basisPx = Number(FLEX_BASIS.exec(String(frame.flex))?.[1]);
      assert.ok(basisPx > 0 && basisPx === DRAMA_GEOMETRY.actorFrameMaxHeightPx, `basis ${frame.flex}`);
    });
  });

  it("draw the caption borders with the widths the fit estimate counts", () => {
    assert.match(String(messageStyle("78%").border), new RegExp(`^${DRAMA_GEOMETRY.messageBorderPx}px solid `));
    assert.match(String(captionStyle.border), new RegExp(`^${DRAMA_GEOMETRY.captionBorderPx}px solid `));
  });
});

describe("every drama caption fits the page", () => {
  const cases = allDramaCaptionCases();

  it("covers both editions, every line with its speaker, and narration", () => {
    assert.ok(cases.some((c) => c.language === "en"));
    assert.ok(cases.some((c) => c.speakerId === undefined));
    assert.ok(cases.some((c) => c.courseId === "youth-assumptions"));
  });

  it("includes message captions whose body wraps, so the case is real", () => {
    const wrapped = cases.filter((c) => {
      const drama = findDrama(c.courseId);
      const rows = drama ? pageRowsFor(drama, c) : undefined;
      return rows?.isMessage === true && rows.captionRows > 2;
    });
    assert.ok(wrapped.length > 0);
  });

  it("leaves at least the minimum visible portrait under the banner and caption", () => {
    const squeezed = cases.filter((c) => roomOf(c) < MIN_VISIBLE_PORTRAIT_PX);
    assert.deepEqual(squeezed, []);
  });

  it("counts a long sender header as its own wrapped rows", () => {
    const drama = findDrama("youth-assumptions");
    assert.ok(drama);
    const line = drama.lines.find((candidate) => captionFor(drama, candidate.speaker, candidate.text).isMessage);
    assert.ok(line);
    const caption = captionFor(drama, line.speaker, line.text);
    const headerRows = estimatedLineCount(VIDEO_LABELS.ja.messageFrom(caption.speaker), jaMessageWidthEm);
    assert.ok(headerRows > 1);
    assert.equal(captionRows(caption, "ja"), headerRows + estimatedLineCount(line.text, jaMessageWidthEm));
  });
});

describe("estimatedLineCount", () => {
  it("packs whole full-width glyphs per row", () => {
    assert.equal(Math.floor(jaMessageWidthEm), 27);
    assert.equal(estimatedLineCount("あ".repeat(27), jaMessageWidthEm), 1);
    assert.equal(estimatedLineCount("あ".repeat(28), jaMessageWidthEm), 2);
    assert.equal(estimatedLineCount("あ".repeat(54), jaMessageWidthEm), 2);
    assert.equal(estimatedLineCount("あ".repeat(55), jaMessageWidthEm), 3);
  });

  it("keeps a closing mark with the glyph before it, so it never starts a row", () => {
    assert.equal(estimatedLineCount("あいう。", 3), 2);
    assert.equal(estimatedLineCount("あい。", 3), 1);
  });

  it("breaks Latin text between words, never inside one", () => {
    assert.equal(Math.ceil(textWidthEm("aaa aaa aaa") / 3.5), 2);
    assert.equal(estimatedLineCount("aaa aaa aaa", 3.5), 3);
    assert.equal(estimatedLineCount("aaa aaa aaa", 4), 2);
    assert.equal(estimatedLineCount("aaa aaa aaa", 6), 1);
    assert.equal(breakTokens("one two  three").length, 3);
  });

  it("spills a token longer than a row onto as many rows as it needs", () => {
    assert.equal(packedRowCount([{ widthEm: 25, spaceAfterEm: 0 }], 10), 3);
    assert.equal(
      packedRowCount(
        [
          { widthEm: 20, spaceAfterEm: 0 },
          { widthEm: 1, spaceAfterEm: 0 },
        ],
        10,
      ),
      3,
    );
  });

  it("is one row for empty text and rejects a row with no width", () => {
    assert.equal(estimatedLineCount("", 10), 1);
    assert.throws(() => estimatedLineCount("あ", 0));
    assert.throws(() => estimatedLineCount("あ", -1));
    assert.throws(() => estimatedLineCount("あ", Number.NaN));
  });

  it("measures text width with full-width glyphs at one em", () => {
    assert.equal(textWidthEm(""), 0);
    assert.equal(textWidthEm("あい"), 2);
    assert.ok(textWidthEm("MW") > textWidthEm("ii"));
  });
});

describe("percentFraction", () => {
  it("reads a CSS percentage and rejects anything else", () => {
    assert.equal(percentFraction("78%"), 0.78);
    assert.equal(percentFraction("100%"), 1);
    assert.throws(() => percentFraction("wide"));
    assert.throws(() => percentFraction("0%"));
  });
});

const fitting: DramaLayoutMeasure = {
  bannerBottomPx: 120,
  portraitTopPx: 148,
  portraitHeightsPx: [560, 560],
  labelBottomPx: 770,
  captionTopPx: 798,
  captionBottomPx: 1030,
  captionInnerBottomPx: 1009,
  textBottomPx: 1000,
};

describe("dramaLayoutProblems", () => {
  it("finds nothing wrong with a page that fits", () => {
    assert.deepEqual(dramaLayoutProblems(fitting), []);
  });

  it("reports text below its box, a box past the page padding, squeezed portraits and overlaps", () => {
    assert.match(dramaLayoutProblems({ ...fitting, textBottomPx: 1070 }).join(), /below its box/);
    assert.match(dramaLayoutProblems({ ...fitting, captionBottomPx: 1100 }).join(), /past the page padding/);
    assert.match(dramaLayoutProblems({ ...fitting, portraitHeightsPx: [560, 200] }).join(), /squeezed/);
    assert.match(dramaLayoutProblems({ ...fitting, labelBottomPx: 820 }).join(), /overlaps the caption/);
    assert.match(dramaLayoutProblems({ ...fitting, bannerBottomPx: 200 }).join(), /overlaps the portraits/);
  });

  it("allows sub-pixel rounding at each edge", () => {
    assert.deepEqual(dramaLayoutProblems({ ...fitting, textBottomPx: 1009.5, captionBottomPx: 1032.5 }), []);
  });
});

describe("parseDramaLayoutLog", () => {
  it("reads the layout check's own lines and ignores the rest", () => {
    const line = `${DRAMA_LAYOUT_LOG_PREFIX}${JSON.stringify({ index: 3, measure: fitting })}`;
    assert.deepEqual(parseDramaLayoutLog(line), { index: 3, measure: fitting });
    assert.equal(parseDramaLayoutLog("some other log"), undefined);
    assert.equal(parseDramaLayoutLog(`${DRAMA_LAYOUT_LOG_PREFIX}{not json`), undefined);
    assert.equal(parseDramaLayoutLog(`${DRAMA_LAYOUT_LOG_PREFIX}{"measure":{}}`), undefined);
  });

  it("keeps the index when the page could not be measured", () => {
    const line = `${DRAMA_LAYOUT_LOG_PREFIX}${JSON.stringify({ index: 2, measure: null })}`;
    assert.deepEqual(parseDramaLayoutLog(line), { index: 2, measure: undefined });
  });
});
