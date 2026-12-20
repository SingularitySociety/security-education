import type { CourseLanguage } from "@security-education/course";
import { callStatus, senderOf, type Drama } from "./drama.ts";
import {
  breakTokens,
  captionTextWidthEm,
  CONTENT_WIDTH_PX,
  DRAMA_GEOMETRY as G,
  estimatedLineCount,
  packedRowCount,
  percentFraction,
  textWidthEm,
  type PageRows,
  type Token,
} from "./dramaColumn.ts";
import { dramas, englishDramas } from "./dramas/index.ts";
import { VIDEO_LABELS } from "./labels.ts";

/** What the caption box shows: a speaker label (empty for narration), the text, and whether it is a message bubble. */
export type CaptionLine = { speaker: string; text: string; isMessage: boolean };

export const captionFor = (drama: Drama, speakerId: string | undefined, text: string): CaptionLine => {
  const actor = drama.actors.find((candidate) => candidate.id === speakerId);
  const isMessage = drama.channel === "message" && actor !== undefined && actor.id === senderOf(drama)?.id;
  return { speaker: actor?.label ?? "", text, isMessage };
};

export type DramaCaptionCase = { courseId: string; language: CourseLanguage; speakerId?: string; text: string };

export const DRAMA_EDITIONS: readonly { language: CourseLanguage; list: readonly Drama[] }[] = [
  { language: "ja", list: dramas },
  { language: "en", list: englishDramas },
];

/** Every caption a drama shows: each line, with its speaker, then each post-stop narration line. */
export const dramaCaptionCases = (drama: Drama, language: CourseLanguage): DramaCaptionCase[] => [
  ...drama.lines.map((line) => ({ courseId: drama.courseId, language, speakerId: line.speaker, text: line.text })),
  ...drama.narration.map((line) => ({ courseId: drama.courseId, language, text: line.text })),
];

export const allDramaCaptionCases = (): DramaCaptionCase[] =>
  DRAMA_EDITIONS.flatMap(({ language, list }) => list.flatMap((drama) => dramaCaptionCases(drama, language)));

const withGapAfter = (tokens: Token[], gapEm: number): Token[] =>
  tokens.map((token, index) =>
    index === tokens.length - 1 ? { ...token, spaceAfterEm: token.spaceAfterEm + gapEm } : token,
  );

/** Rows the whole caption fills: a message bubble breaks after its sender header; spoken lines run the label inline. */
export const captionRows = (caption: CaptionLine, language: CourseLanguage): number => {
  const labels = VIDEO_LABELS[language];
  if (caption.isMessage) {
    const widthEm = captionTextWidthEm(percentFraction(labels.messageMaxWidth), true);
    return estimatedLineCount(labels.messageFrom(caption.speaker), widthEm) + estimatedLineCount(caption.text, widthEm);
  }
  const speakerTokens = caption.speaker
    ? withGapAfter(breakTokens(caption.speaker), G.speakerGapPx / G.captionFontPx)
    : [];
  return packedRowCount([...speakerTokens, ...breakTokens(caption.text)], captionTextWidthEm(1, false));
};

// Bold glyphs run a little wider than the regular widths the estimate assumes.
const BOLD_WIDTH_FACTOR = 1.05;
const boldEm = (fontPx: number): number => fontPx * BOLD_WIDTH_FACTOR;

/** Rows of the call banner's status text, which shares the row with the drama's caption pill. */
export const bannerRows = (drama: Drama, language: CourseLanguage): number => {
  const labels = VIDEO_LABELS[language];
  const pillPx = textWidthEm(drama.caption) * boldEm(G.bannerFontPx) + 2 * G.bannerPillPaddingXPx;
  const statusRowEm = (CONTENT_WIDTH_PX - pillPx - 2 * (G.bannerStatusPaddingXPx + 1)) / boldEm(G.bannerFontPx);
  const callerLine = labels.callerLine(drama.caller.name, drama.caller.detail);
  return Math.max(
    ...[true, false].map((arriving) =>
      estimatedLineCount(`${callStatus(drama.channel, arriving, language)} ${callerLine}`, statusRowEm),
    ),
  );
};

export const actorLabelRows = (drama: Drama): number => {
  const columns = drama.actors.length;
  const columnPx = (CONTENT_WIDTH_PX - (columns - 1) * G.panelsGapPx) / columns;
  return Math.max(
    ...drama.actors.map((actor) => estimatedLineCount(actor.label, columnPx / boldEm(G.actorLabelFontPx))),
  );
};

export const pageRowsFor = (drama: Drama, dramaCase: DramaCaptionCase): PageRows => {
  const caption = captionFor(drama, dramaCase.speakerId, dramaCase.text);
  return {
    bannerRows: bannerRows(drama, dramaCase.language),
    captionRows: captionRows(caption, dramaCase.language),
    isMessage: caption.isMessage,
    labelRows: actorLabelRows(drama),
  };
};
