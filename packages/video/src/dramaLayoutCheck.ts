import { DRAMA_GEOMETRY as G, MIN_VISIBLE_PORTRAIT_PX } from "./dramaColumn.ts";
import { frameOverflowPx } from "./fitToFrame.ts";
import { VIDEO_HEIGHT_PX } from "./videoSize.ts";

/** Where the drawn drama page put its parts, in page pixels, as measured in the browser. */
export type DramaLayoutMeasure = {
  bannerBottomPx: number;
  portraitTopPx: number;
  portraitHeightsPx: number[];
  labelBottomPx: number;
  captionTopPx: number;
  captionBottomPx: number;
  captionInnerBottomPx: number;
  textBottomPx: number;
};

export const DRAMA_LAYOUT_LOG_PREFIX = "drama-layout:";
export const DRAMA_LAYOUT_CHECK_ID = "drama-layout-check";

// Sub-pixel rounding between rects of the same box; anything larger is a real overflow.
const TOLERANCE_PX = 1;

const SCALAR_KEYS = [
  "bannerBottomPx",
  "portraitTopPx",
  "labelBottomPx",
  "captionTopPx",
  "captionBottomPx",
  "captionInnerBottomPx",
  "textBottomPx",
] as const satisfies readonly (keyof DramaLayoutMeasure)[];

const isNumber = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value);

export const isDramaLayoutMeasure = (value: unknown): value is DramaLayoutMeasure => {
  if (typeof value !== "object" || value === null) return false;
  const record: Record<string, unknown> = { ...value };
  const heights = record.portraitHeightsPx;
  return (
    SCALAR_KEYS.every((key) => isNumber(record[key])) &&
    Array.isArray(heights) &&
    heights.length > 0 &&
    heights.every(isNumber)
  );
};

/** What is wrong with a drawn drama page: text outside its box, the box off the page, or portraits squeezed away. */
export const dramaLayoutProblems = (measure: DramaLayoutMeasure): string[] => {
  const pageOverflowPx = frameOverflowPx({
    contentBottomPx: measure.captionBottomPx,
    frameHeightPx: VIDEO_HEIGHT_PX,
    paddingBottomPx: G.pagePaddingYPx,
  });
  const smallestPortraitPx = Math.min(...measure.portraitHeightsPx);
  return [
    measure.textBottomPx > measure.captionInnerBottomPx + TOLERANCE_PX
      ? `text runs ${Math.round(measure.textBottomPx - measure.captionInnerBottomPx)}px below its box`
      : "",
    pageOverflowPx > TOLERANCE_PX ? `caption box runs ${Math.round(pageOverflowPx)}px past the page padding` : "",
    smallestPortraitPx < MIN_VISIBLE_PORTRAIT_PX ? `portrait squeezed to ${Math.round(smallestPortraitPx)}px` : "",
    measure.labelBottomPx > measure.captionTopPx + TOLERANCE_PX ? "actor label overlaps the caption" : "",
    measure.bannerBottomPx > measure.portraitTopPx + TOLERANCE_PX ? "banner overlaps the portraits" : "",
  ].filter((problem) => problem !== "");
};

export type DramaLayoutLog = { index: number; measure: DramaLayoutMeasure | undefined };

/** Reads one browser log line written by the layout check page; other lines give undefined. */
export const parseDramaLayoutLog = (text: string): DramaLayoutLog | undefined => {
  if (!text.startsWith(DRAMA_LAYOUT_LOG_PREFIX)) return undefined;
  try {
    const parsed: unknown = JSON.parse(text.slice(DRAMA_LAYOUT_LOG_PREFIX.length));
    if (typeof parsed !== "object" || parsed === null || !("index" in parsed) || !isNumber(parsed.index))
      return undefined;
    const measure = "measure" in parsed && isDramaLayoutMeasure(parsed.measure) ? parsed.measure : undefined;
    return { index: parsed.index, measure };
  } catch {
    return undefined;
  }
};
