import type { CourseLanguage } from "@security-education/course";
import type { DramaManifest } from "./drama.ts";
import { ENGLISH_MAX_CUE_CHARS, splitEnglishSentence } from "./englishText.ts";
import { VIDEO_LABELS } from "./labels.ts";
import { SCENE_LEAD_IN_FRAMES, sceneFramesFor, type VoiceDurations } from "./voice.ts";
import { isCommaInsideSpelledNumber } from "./spelledNumbers.ts";

// Where each sentence sits in a scene's narration audio, in seconds from the start of that audio.
export type SentenceSpan = { startSeconds: number; endSeconds: number };
export type SentenceTimings = Record<string, SentenceSpan[]>;

export type SubtitleCue = { startSeconds: number; endSeconds: number; text: string };

// `speakers` names who says each sentence; every cue of that sentence starts with it, so a split line keeps its speaker.
export type SubtitleScene = { id: string; sentences: string[]; speakers?: string[] };

export type SubtitleTiming = {
  narrationSeconds: VoiceDurations;
  sentenceTimings: SentenceTimings;
  fps: number;
  language?: CourseLanguage;
};

// About two lines of a subtitle at the video's width; longer sentences are split into several cues.
export const MAX_CUE_CHARS = 40;
const BREAK_AFTER = new Set(["、", "。", "！", "？", "」", "』", "）"]);
const MS_PER_SECOND = 1000;
const SECONDS_PER_MINUTE = 60;
const SECONDS_PER_HOUR = 3600;

export const sentenceTimingsFileName = (courseId: string): string => `voice/${courseId}/sentence-timings.json`;

const isSentenceSpan = (value: unknown): value is SentenceSpan =>
  typeof value === "object" &&
  value !== null &&
  "startSeconds" in value &&
  "endSeconds" in value &&
  typeof value.startSeconds === "number" &&
  typeof value.endSeconds === "number" &&
  Number.isFinite(value.endSeconds) &&
  value.startSeconds >= 0 &&
  value.endSeconds > value.startSeconds;

export const isSentenceTimings = (value: unknown): value is SentenceTimings =>
  typeof value === "object" &&
  value !== null &&
  !Array.isArray(value) &&
  Object.values(value).every((spans) => Array.isArray(spans) && spans.every(isSentenceSpan));

// Splits after punctuation, packing pieces into chunks of at most maxChars; a piece longer than that is cut.
export const splitSentence = (sentence: string, maxChars: number = MAX_CUE_CHARS): string[] => {
  const pieces = cutLongPieces(piecesAtBreaks(sentence.replace(/\s+/gu, " ").trim()), maxChars);
  return pieces.reduce<string[]>((chunks, piece) => {
    const last = chunks.at(-1);
    if (last !== undefined && [...last].length + [...piece].length <= maxChars)
      return [...chunks.slice(0, -1), last + piece];
    return [...chunks, piece];
  }, []);
};

const piecesAtBreaks = (text: string): string[] =>
  [...text]
    .reduce<string[]>((pieces, char, index, chars) => {
      const current = (pieces.at(-1) ?? "") + char;
      const rest = pieces.slice(0, -1);
      const breakHere =
        BREAK_AFTER.has(char) && !BREAK_AFTER.has(chars[index + 1] ?? "") && !isCommaInsideSpelledNumber(chars, index);
      return breakHere ? [...rest, current, ""] : [...rest, current];
    }, [])
    .filter((piece) => piece.length > 0);

const cutLongPieces = (pieces: string[], maxChars: number): string[] =>
  pieces.flatMap((piece) => {
    const chars = [...piece];
    const count = Math.ceil(chars.length / maxChars);
    return Array.from({ length: count }, (_, i) => chars.slice(i * maxChars, (i + 1) * maxChars).join(""));
  });

const maxCueChars = (language: CourseLanguage): number => (language === "en" ? ENGLISH_MAX_CUE_CHARS : MAX_CUE_CHARS);

const cueTexts = (sentence: string, language: CourseLanguage, maxChars: number): string[] =>
  language === "en" ? splitEnglishSentence(sentence, maxChars) : splitSentence(sentence, maxChars);

// Within one sentence, each chunk gets time in proportion to its length.
const cuesForSentence = (
  sentence: string,
  startSeconds: number,
  endSeconds: number,
  language: CourseLanguage,
  maxChars: number = maxCueChars(language),
): SubtitleCue[] => {
  const chunks = cueTexts(sentence, language, maxChars);
  const totalChars = chunks.reduce((sum, chunk) => sum + [...chunk].length, 0);
  const secondsPerChar = (endSeconds - startSeconds) / totalChars;
  return chunks.reduce<{ cues: SubtitleCue[]; offsetChars: number }>(
    ({ cues, offsetChars }, chunk) => {
      const nextOffset = offsetChars + [...chunk].length;
      const cue = {
        startSeconds: startSeconds + offsetChars * secondsPerChar,
        endSeconds: startSeconds + nextOffset * secondsPerChar,
        text: chunk,
      };
      return { cues: [...cues, cue], offsetChars: nextOffset };
    },
    { cues: [], offsetChars: 0 },
  ).cues;
};

/** A sentence's cues; with a speaker, every piece starts with the name, and the name counts toward the cue length. */
const speakerCues = (
  speaker: string | undefined,
  sentence: string,
  startSeconds: number,
  endSeconds: number,
  language: CourseLanguage,
): SubtitleCue[] => {
  if (speaker === undefined) return cuesForSentence(sentence, startSeconds, endSeconds, language);
  const prefixed = cuesForSentence(
    sentence,
    startSeconds,
    endSeconds,
    language,
    maxCueChars(language) - [...speaker].length,
  );
  return prefixed.map((cue) => ({ ...cue, text: `${speaker}${cue.text}` }));
};

const sceneCues = (scene: SubtitleScene, sceneStartFrame: number, timing: SubtitleTiming): SubtitleCue[] => {
  const spans = timing.sentenceTimings[scene.id];
  if (spans === undefined) throw new Error(`No sentence timings for scene ${scene.id}`);
  if (spans.length !== scene.sentences.length)
    throw new Error(`Scene ${scene.id} has ${scene.sentences.length} sentences but ${spans.length} timings`);
  const audioStartSeconds = (sceneStartFrame + SCENE_LEAD_IN_FRAMES) / timing.fps;
  return scene.sentences.flatMap((sentence, index) => {
    const span = spans[index];
    if (span === undefined) return [];
    const startSeconds = audioStartSeconds + span.startSeconds;
    const endSeconds = audioStartSeconds + span.endSeconds;
    return speakerCues(scene.speakers?.[index], sentence, startSeconds, endSeconds, timing.language ?? "ja");
  });
};

const sceneFrames = (scene: SubtitleScene, timing: SubtitleTiming): number => {
  const seconds = timing.narrationSeconds[scene.id];
  if (seconds === undefined) throw new Error(`No narration duration for scene ${scene.id}`);
  return sceneFramesFor(seconds, timing.fps);
};

// Scenes play back to back, each starting after the previous scene's frames, as in CourseVideo.
// `firstFrame` is where the first scene starts: after the opening drama, when the course has one.
export const buildCues = (scenes: readonly SubtitleScene[], timing: SubtitleTiming, firstFrame = 0): SubtitleCue[] =>
  scenes.reduce<{ cues: SubtitleCue[]; startFrame: number }>(
    ({ cues, startFrame }, scene) => ({
      cues: [...cues, ...sceneCues(scene, startFrame, timing)],
      startFrame: startFrame + sceneFrames(scene, timing),
    }),
    { cues: [], startFrame: firstFrame },
  ).cues;

/** The opening drama's subtitles: each actor's line with who says it, then the narrator who stops the scene. */
// A comfortable reading pace for adult English subtitles; a short line stays up into the pause after it to reach it.
export const ENGLISH_READING_CHARS_PER_SECOND = 20;

const startsAfter = (manifest: DramaManifest, seconds: number): number =>
  Math.min(
    manifest.durationSeconds,
    ...[...manifest.lines, ...manifest.narration]
      .map((line) => line.startSeconds)
      .filter((startSeconds) => startSeconds > seconds),
  );

/**
 * One cue for one English line, never split by time (a split by length drifts from the speech): it runs from the
 * line's start into the following pause, if the text needs it, but never past the next line.
 */
const wholeLineCue = (manifest: DramaManifest, line: DramaManifest["lines"][number], text: string): SubtitleCue => {
  if ([...text].length > ENGLISH_MAX_CUE_CHARS) throw new Error(`Drama line is too long for one subtitle: ${text}`);
  const readingEnd = line.startSeconds + [...text].length / ENGLISH_READING_CHARS_PER_SECOND;
  const endSeconds = Math.min(startsAfter(manifest, line.startSeconds), Math.max(line.endSeconds, readingEnd));
  return { startSeconds: line.startSeconds, endSeconds, text };
};

const japaneseLineCues = (line: DramaManifest["lines"][number], label: string | undefined): SubtitleCue[] => {
  const text = label === undefined ? line.text : `${label}${VIDEO_LABELS.ja.speakerSeparator}${line.text}`;
  return cuesForSentence(text, line.startSeconds, line.endSeconds, "ja");
};

/** Drama subtitles: each line with its speaker's name, then the narrator. */
export const dramaCues = (
  manifest: DramaManifest,
  speakerLabels: Readonly<Record<string, string>>,
  language: CourseLanguage = "ja",
): SubtitleCue[] => [
  ...manifest.lines.flatMap((line) => {
    const label = speakerLabels[line.speaker];
    if (language === "ja") return japaneseLineCues(line, label);
    const text = label === undefined ? line.text : `${label}${VIDEO_LABELS.en.speakerSeparator}${line.text}`;
    return [wholeLineCue(manifest, line, text)];
  }),
  ...manifest.narration.flatMap((line) => cuesForSentence(line.text, line.startSeconds, line.endSeconds, language)),
];

const pad = (value: number, width: number): string => String(value).padStart(width, "0");

const timestamp = (seconds: number, msSeparator: string): string => {
  const totalMs = Math.max(0, Math.round(seconds * MS_PER_SECOND));
  const totalSeconds = Math.floor(totalMs / MS_PER_SECOND);
  const hours = Math.floor(totalSeconds / SECONDS_PER_HOUR);
  const minutes = Math.floor((totalSeconds % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE);
  const secs = totalSeconds % SECONDS_PER_MINUTE;
  return `${pad(hours, 2)}:${pad(minutes, 2)}:${pad(secs, 2)}${msSeparator}${pad(totalMs % MS_PER_SECOND, 3)}`;
};

const cueRange = (cue: SubtitleCue, msSeparator: string): string =>
  `${timestamp(cue.startSeconds, msSeparator)} --> ${timestamp(cue.endSeconds, msSeparator)}`;

export const formatSrt = (cues: readonly SubtitleCue[]): string =>
  cues.map((cue, index) => [String(index + 1), cueRange(cue, ","), cue.text, ""].join("\n")).join("\n");

// WebVTT cue text is markup, so a bare & or < would be read as an entity or a tag.
const escapeVttText = (text: string): string => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;");

export const formatVtt = (cues: readonly SubtitleCue[]): string =>
  ["WEBVTT", "", ...cues.map((cue) => [cueRange(cue, "."), escapeVttText(cue.text), ""].join("\n"))].join("\n");
