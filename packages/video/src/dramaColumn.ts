import { VIDEO_HEIGHT_PX, VIDEO_WIDTH_PX } from "./videoSize.ts";

/** Sizes the drama page is drawn with; the scene styles read them, and the fit estimate below counts with them. */
export const DRAMA_GEOMETRY = {
  pagePaddingYPx: 48,
  pagePaddingXPx: 96,
  columnGapPx: 28,
  bannerFontPx: 30,
  bannerPillPaddingXPx: 22,
  bannerStatusPaddingYPx: 10,
  bannerStatusPaddingXPx: 26,
  panelsGapPx: 56,
  actorFrameMaxHeightPx: 640,
  actorLabelGapPx: 12,
  actorLabelFontPx: 34,
  captionFontPx: 46,
  captionLineHeight: 1.4,
  captionPaddingYPx: 18,
  captionPaddingXPx: 36,
  captionMinHeightPx: 130,
  captionBorderPx: 1,
  messageBorderPx: 3,
  speakerGapPx: 18,
} as const;

/** The least portrait height that still shows a face; a caption that leaves less is too long for the page. */
export const MIN_VISIBLE_PORTRAIT_PX = 360;

// An approximation of the fonts' CSS "normal" line height; `yarn video:drama-layout` measures the real page.
const NORMAL_LINE_HEIGHT = 1.5;

const G = DRAMA_GEOMETRY;
export const CONTENT_WIDTH_PX = VIDEO_WIDTH_PX - 2 * G.pagePaddingXPx;

export type Token = { widthEm: number; spaceAfterEm: number };

const FULL_WIDTH_EM = 1;
const SPACE_EM = 0.3;
const WIDE_LATIN_EM = 0.9;
const CAPITAL_EM = 0.72;
const LATIN_EM = 0.6;
const LAST_HALF_WIDTH_CODE_POINT = 0xff;
const WIDE_LATIN = /[MWmw@%&]/;
const CAPITAL_OR_DIGIT = /[A-Z0-9]/;
// Kinsoku: a Japanese line may not start with these, so each travels with the glyph before it.
const NO_LINE_START = /[、。，．」』）】〉》！？…ーっゃゅょぁぃぅぇぉッャュョァィゥェォ・：；]/;
const NO_LINE_END = /[「『（【〈《]/;

const isFullWidth = (char: string): boolean => (char.codePointAt(0) ?? 0) > LAST_HALF_WIDTH_CODE_POINT;

/** Width of one glyph in ems: full-width is one em; Latin uses assumed upper estimates per class. */
export const glyphWidthEm = (char: string): number => {
  if (isFullWidth(char)) return FULL_WIDTH_EM;
  if (char === " ") return SPACE_EM;
  if (WIDE_LATIN.test(char)) return WIDE_LATIN_EM;
  return CAPITAL_OR_DIGIT.test(char) ? CAPITAL_EM : LATIN_EM;
};

export const textWidthEm = (text: string): number => [...text].reduce((sum, char) => sum + glyphWidthEm(char), 0);

type TokenDraft = { tokens: Token[]; glueNext: boolean; inWord: boolean };

const joinsLastToken = (draft: TokenDraft, last: Token | undefined, char: string): last is Token =>
  last !== undefined &&
  last.spaceAfterEm === 0 &&
  (draft.glueNext || NO_LINE_START.test(char) || (draft.inWord && !isFullWidth(char)));

const addGlyph = (draft: TokenDraft, char: string): TokenDraft => {
  const last = draft.tokens.at(-1);
  if (char === " ") {
    if (last) last.spaceAfterEm += SPACE_EM;
    return { ...draft, glueNext: false, inWord: false };
  }
  if (joinsLastToken(draft, last, char)) last.widthEm += glyphWidthEm(char);
  else draft.tokens.push({ widthEm: glyphWidthEm(char), spaceAfterEm: 0 });
  return { tokens: draft.tokens, glueNext: NO_LINE_END.test(char), inWord: !isFullWidth(char) };
};

/** Splits text into pieces a line may not break inside: one Japanese glyph with its kinsoku neighbours, or one Latin word. */
export const breakTokens = (text: string): Token[] =>
  [...text].reduce(addGlyph, { tokens: [], glueNext: false, inWord: false }).tokens;

type Packing = { rows: number; usedEm: number };

const placeToken =
  (rowWidthEm: number) =>
  (packing: Packing, token: Token): Packing => {
    if (packing.usedEm === 0) {
      const extraRows = Math.max(1, Math.ceil(token.widthEm / rowWidthEm)) - 1;
      const lastRowEm = token.widthEm - extraRows * rowWidthEm;
      return { rows: packing.rows + extraRows, usedEm: lastRowEm + token.spaceAfterEm };
    }
    if (packing.usedEm + token.widthEm <= rowWidthEm)
      return { rows: packing.rows, usedEm: packing.usedEm + token.widthEm + token.spaceAfterEm };
    return placeToken(rowWidthEm)({ rows: packing.rows + 1, usedEm: 0 }, token);
  };

/** How many rows the tokens fill when packed whole, left to right, into rows `rowWidthEm` wide. */
export const packedRowCount = (tokens: readonly Token[], rowWidthEm: number): number => {
  if (!(rowWidthEm > 0)) throw new Error(`row width must be positive, got ${rowWidthEm}`);
  return tokens.reduce(placeToken(rowWidthEm), { rows: 1, usedEm: 0 }).rows;
};

export const estimatedLineCount = (text: string, rowWidthEm: number): number =>
  packedRowCount(breakTokens(text), rowWidthEm);

const PERCENT = 100;

/** "78%" → 0.78; the message bubble's width label is a CSS percentage. */
export const percentFraction = (percent: string): number => {
  const fraction = Number(percent.replace(/%$/, "")) / PERCENT;
  if (!(fraction > 0)) throw new Error(`not a positive percentage: ${percent}`);
  return fraction;
};

export const captionBorderPx = (isMessage: boolean): number => (isMessage ? G.messageBorderPx : G.captionBorderPx);

/** The width, in caption ems, left for text in a caption box that takes `boxWidthFraction` of the page. */
export const captionTextWidthEm = (boxWidthFraction: number, isMessage: boolean): number => {
  const boxWidthPx = CONTENT_WIDTH_PX * boxWidthFraction;
  return (boxWidthPx - 2 * (G.captionPaddingXPx + captionBorderPx(isMessage))) / G.captionFontPx;
};

export const captionHeightPx = (rows: number, isMessage: boolean): number =>
  Math.max(
    G.captionMinHeightPx,
    2 * (G.captionPaddingYPx + captionBorderPx(isMessage)) + rows * G.captionFontPx * G.captionLineHeight,
  );

export const bannerHeightPx = (statusRows: number): number =>
  2 * G.bannerStatusPaddingYPx + statusRows * G.bannerFontPx * NORMAL_LINE_HEIGHT;

export const actorLabelHeightPx = (rows: number): number => rows * G.actorLabelFontPx * NORMAL_LINE_HEIGHT;

export type PageRows = { bannerRows: number; captionRows: number; isMessage: boolean; labelRows: number };

/** The portrait height left once the banner, caption and actor labels take theirs, capped at the frame's maximum. */
export const portraitRoomPx = ({ bannerRows, captionRows, isMessage, labelRows }: PageRows): number => {
  const columnPx = VIDEO_HEIGHT_PX - 2 * G.pagePaddingYPx - 2 * G.columnGapPx;
  const takenPx =
    bannerHeightPx(bannerRows) +
    captionHeightPx(captionRows, isMessage) +
    G.actorLabelGapPx +
    actorLabelHeightPx(labelRows);
  return Math.min(G.actorFrameMaxHeightPx, columnPx - takenPx);
};
