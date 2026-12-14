import type { CourseLanguage } from "@security-education/course";
import type { DramaManifest } from "./drama.ts";
import { ENGLISH_MAX_CUE_CHARS, splitEnglishSentence } from "./englishText.ts";
import { VIDEO_LABELS } from "./labels.ts";
import { SCENE_LEAD_IN_FRAMES, sceneFramesFor, type VoiceDurations } from "./voice.ts";

// Where each sentence sits in a scene's narration audio, in seconds from the start of that audio.
export type SentenceSpan = { startSeconds: number; endSeconds: number };
export type SentenceTimings = Record<string, SentenceSpan[]>;

export type SubtitleCue = { startSeconds: number; endSeconds: number; text: string };

export type SubtitleScene = { id: string; sentences: string[] };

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
      const breakHere = BREAK_AFTER.has(char) && !BREAK_AFTER.has(chars[index + 1] ?? "");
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

// Within one sentence, each chunk gets time in proportion to its length; `leadChars` adds reading time to the first.
const cuesForSentence = (
  sentence: string,
  startSeconds: number,
  endSeconds: number,
  language: CourseLanguage,
  maxChars: number = maxCueChars(language),
  leadChars = 0,
): SubtitleCue[] => {
  const chunks = cueTexts(sentence, language, maxChars);
  const totalChars = leadChars + chunks.reduce((sum, chunk) => sum + [...chunk].length, 0);
  const secondsPerChar = (endSeconds - startSeconds) / totalChars;
  return chunks.reduce<{ cues: SubtitleCue[]; offsetChars: number }>(
    ({ cues, offsetChars }, chunk, index) => {
      const nextOffset = offsetChars + [...chunk].length + (index === 0 ? leadChars : 0);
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
    return cuesForSentence(sentence, startSeconds, audioStartSeconds + span.endSeconds, timing.language ?? "ja");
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
export const dramaCues = (
  manifest: DramaManifest,
  speakerLabels: Readonly<Record<string, string>>,
  language: CourseLanguage = "ja",
): SubtitleCue[] => [
  ...manifest.lines.flatMap((line) => {
    const label = speakerLabels[line.speaker];
    if (label === undefined) return cuesForSentence(line.text, line.startSeconds, line.endSeconds, language);
    const prefix = `${label}${VIDEO_LABELS[language].speakerSeparator}`;
    // Japanese subtitles already published time the name with the line; keep them as they are.
    if (language === "ja")
      return cuesForSentence(`${prefix}${line.text}`, line.startSeconds, line.endSeconds, language);
    // The name rides on the line's first cue, which leaves room for it and stays up long enough to read it too.
    const room = maxCueChars(language) - [...prefix].length;
    const cues = cuesForSentence(line.text, line.startSeconds, line.endSeconds, language, room, [...prefix].length);
    return cues.map((cue, index) => (index === 0 ? { ...cue, text: `${prefix}${cue.text}` } : cue));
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
