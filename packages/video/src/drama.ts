import type { CourseLanguage } from "@security-education/course";
import { VIDEO_LABELS } from "./labels.ts";
export type DramaEmotion = "neutral" | "happy" | "sad" | "angry" | "surprised" | "relaxed";

export type VoiceProvider = "elevenlabs" | "kotodama";

/** How the scam reaches the victim; messages are shown as bubbles and announced by a notification sound. */
export type DramaChannel = "phone" | "video" | "message";

export type DramaActor = {
  id: string;
  label: string;
  /** A short name for subtitles, so a whole English line fits one cue; the screen keeps `label`. */
  captionName?: string;
  avatarUrl: string;
  /** The left actor is the one who reaches out; with a message channel, their lines are messages. */
  side: "left" | "right";
  voices: Record<VoiceProvider, string>;
};

export type DramaLine = {
  speaker: string;
  text: string;
  emotion: DramaEmotion;
};

export type NarratorLine = {
  text: string;
  reading: string;
};

export type Drama = {
  courseId: string;
  channel: DramaChannel;
  caption: string;
  caller: { name: string; detail: string };
  actors: DramaActor[];
  lines: DramaLine[];
  narration: NarratorLine[];
};

export type TimedSpan = { startSeconds: number; endSeconds: number };

export type DramaLayout = {
  lines: TimedSpan[];
  stopSeconds: number;
  narration: TimedSpan[];
  durationSeconds: number;
};

/** Silence before the first line: a call rings for a while, a message arrives with one short chime. */
export const DRAMA_LEAD_SECONDS: Record<DramaChannel, number> = { phone: 2.6, video: 2.6, message: 1.2 };

/** Pause between lines; a message needs room for its chime before it is read. */
export const DRAMA_LINE_GAP_SECONDS: Record<DramaChannel, number> = { phone: 0.35, video: 0.35, message: 0.6 };

export const DRAMA_TIMING = {
  stopAfterLastLineSeconds: 0.15,
  narrationAfterStopSeconds: 1.1,
  narrationGapSeconds: 0.4,
  tailSeconds: 1.2,
} as const;

export const placeInSequence = (lengthsSeconds: readonly number[], firstStartSeconds: number, gapSeconds: number) =>
  lengthsSeconds.reduce<{ spans: TimedSpan[]; nextStartSeconds: number }>(
    ({ spans, nextStartSeconds }, lengthSeconds) => {
      const span = { startSeconds: nextStartSeconds, endSeconds: nextStartSeconds + lengthSeconds };
      return { spans: [...spans, span], nextStartSeconds: span.endSeconds + gapSeconds };
    },
    { spans: [], nextStartSeconds: firstStartSeconds },
  ).spans;

const assertPositive = (lengthsSeconds: readonly number[], what: string): void => {
  if (lengthsSeconds.length === 0) throw new Error(`A drama needs at least one ${what}`);
  const bad = lengthsSeconds.find((seconds) => !Number.isFinite(seconds) || seconds <= 0);
  if (bad !== undefined) throw new Error(`Every ${what} must have a positive length, got ${bad}`);
};

/** Where each spoken line falls: the call or message arrives, the exchange plays out, a hit stops it, the narrator speaks. */
export const layoutDrama = (
  lineSeconds: readonly number[],
  narrationSeconds: readonly number[],
  channel: DramaChannel,
): DramaLayout => {
  assertPositive(lineSeconds, "line");
  assertPositive(narrationSeconds, "narration line");
  const lines = placeInSequence(lineSeconds, DRAMA_LEAD_SECONDS[channel], DRAMA_LINE_GAP_SECONDS[channel]);
  const stopSeconds = (lines.at(-1)?.endSeconds ?? 0) + DRAMA_TIMING.stopAfterLastLineSeconds;
  const narration = placeInSequence(
    narrationSeconds,
    stopSeconds + DRAMA_TIMING.narrationAfterStopSeconds,
    DRAMA_TIMING.narrationGapSeconds,
  );
  const durationSeconds = (narration.at(-1)?.endSeconds ?? stopSeconds) + DRAMA_TIMING.tailSeconds;
  return { lines, stopSeconds, narration, durationSeconds };
};

/** The status shown beside the sender: before the first line the call or message is still arriving. */
export const callStatus = (channel: DramaChannel, arriving: boolean, language: CourseLanguage = "ja"): string => {
  const status = VIDEO_LABELS[language].callStatus[channel];
  return arriving ? status.arriving : status.ongoing;
};

/** The actor who reaches out; with a message channel, their lines are shown as messages. */
export const senderOf = (drama: Drama): DramaActor | undefined => drama.actors.find((actor) => actor.side === "left");

/** The drama's length in video frames; the course's own scenes start right after it. */
export const dramaFrames = (durationSeconds: number, fps: number): number => Math.ceil(durationSeconds * fps);

export const dramaDir = (courseId: string): string => `drama/${courseId}`;
export const dramaManifestFileName = (courseId: string): string => `${dramaDir(courseId)}/manifest.json`;

export type DramaManifest = {
  durationSeconds: number;
  stopSeconds: number;
  tracks: Record<string, string>;
  lines: (TimedSpan & { speaker: string; text: string; audio: string })[];
  narration: (TimedSpan & { text: string; audio: string })[];
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isFiniteNumber = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value);

const isSpan = (value: Record<string, unknown>): boolean =>
  isFiniteNumber(value.startSeconds) &&
  isFiniteNumber(value.endSeconds) &&
  value.startSeconds >= 0 &&
  value.endSeconds > value.startSeconds;

const isPath = (value: unknown): boolean => typeof value === "string" && value.length > 0;

const isSpokenLine = (value: unknown): boolean =>
  isRecord(value) && isSpan(value) && typeof value.text === "string" && isPath(value.audio);

const isActorLine = (value: unknown): boolean =>
  isSpokenLine(value) && isRecord(value) && typeof value.speaker === "string";

const isNonEmptyArrayOf = (value: unknown, isItem: (item: unknown) => boolean): value is unknown[] =>
  Array.isArray(value) && value.length > 0 && value.every(isItem);

const endsBy = (spans: unknown[], limitSeconds: number): boolean =>
  spans.every((span) => isRecord(span) && isFiniteNumber(span.endSeconds) && span.endSeconds <= limitSeconds);

/** The stop falls inside the drama, and every line and narration fits before its end. */
const hasValidTiming = (value: Record<string, unknown>, lines: unknown[], narration: unknown[]): boolean =>
  isFiniteNumber(value.durationSeconds) &&
  isFiniteNumber(value.stopSeconds) &&
  value.stopSeconds > 0 &&
  value.stopSeconds < value.durationSeconds &&
  endsBy(lines, value.durationSeconds) &&
  endsBy(narration, value.durationSeconds);

export const isDramaManifest = (value: unknown): value is DramaManifest =>
  isRecord(value) &&
  isRecord(value.tracks) &&
  Object.values(value.tracks).every(isPath) &&
  isNonEmptyArrayOf(value.lines, isActorLine) &&
  isNonEmptyArrayOf(value.narration, isSpokenLine) &&
  hasValidTiming(value, value.lines, value.narration);

/** Remotion's frameRange end is inclusive, so the first `seconds` end one frame before seconds × fps. */
export const firstSecondsEndFrame = (seconds: number, fps: number, durationInFrames: number): number => {
  const lastFrame = durationInFrames - 1;
  return Math.max(0, Math.min(lastFrame, Math.ceil(seconds * fps) - 1));
};
