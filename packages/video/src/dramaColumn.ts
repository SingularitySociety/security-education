import type { CSSProperties } from "react";

export const ACTOR_FRAME_MAX_HEIGHT_PX = 640;
export const CAPTION_FONT_PX = 46;
export const PAGE_PADDING_X_PX = 96;
export const CAPTION_PADDING_X_PX = 36;
const VIDEO_WIDTH_PX = 1920;
const CAPTION_BORDER_MAX_PX = 3;

// A caption's explicit minHeight replaces flex's "no smaller than the text" floor, so the portraits give way instead.
export const DRAMA_COLUMN_FLEX = {
  panels: { flex: 1, minHeight: 0 },
  actorColumn: { minHeight: 0 },
  actorFrame: { flex: `0 1 ${ACTOR_FRAME_MAX_HEIGHT_PX}px`, minHeight: 0 },
  caption: { flexShrink: 0 },
} as const satisfies Record<string, CSSProperties>;

const FULL_WIDTH_EM = 1;
const HALF_WIDTH_EM = 0.6;
const LAST_HALF_WIDTH_CODE_POINT = 0xff;

const charWidthEm = (char: string): number =>
  (char.codePointAt(0) ?? 0) > LAST_HALF_WIDTH_CODE_POINT ? FULL_WIDTH_EM : HALF_WIDTH_EM;

export const textWidthEm = (text: string): number => [...text].reduce((sum, char) => sum + charWidthEm(char), 0);

/** A conservative estimate of how many lines `text` wraps to in a box `boxWidthEm` wide. */
export const estimatedLineCount = (text: string, boxWidthEm: number): number => {
  if (boxWidthEm <= 0) throw new Error(`box width must be positive, got ${boxWidthEm}`);
  return Math.max(1, Math.ceil(textWidthEm(text) / boxWidthEm));
};

/** The width, in caption ems, left for text in a caption box that takes `boxWidthFraction` of the page. */
export const captionTextWidthEm = (boxWidthFraction: number): number => {
  const contentWidthPx = VIDEO_WIDTH_PX - 2 * PAGE_PADDING_X_PX;
  const boxWidthPx = contentWidthPx * boxWidthFraction;
  return (boxWidthPx - 2 * (CAPTION_PADDING_X_PX + CAPTION_BORDER_MAX_PX)) / CAPTION_FONT_PX;
};
