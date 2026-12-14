import {
  findKidsCourse,
  type DialogueLine,
  type DialogueScene,
  type KidsEmotion,
  type KidsSpeaker,
} from "@security-education/course";
import type { SentenceSpan, SentenceTimings } from "./subtitles.ts";

export type StageMoment = {
  // The line most recently begun; it stays shown through the pause after it.
  lineIndex: number | undefined;
  speaking: KidsSpeaker | undefined;
  emotions: Record<KidsSpeaker, KidsEmotion>;
};

const startedBy = (spans: readonly SentenceSpan[], seconds: number): number =>
  spans.reduce((last, span, index) => (span.startSeconds <= seconds ? index : last), -1);

/** Who is talking at a moment of a scene's audio, and the face each character keeps from their own latest line. */
export const stageMomentAt = (
  lines: readonly DialogueLine[],
  spans: readonly SentenceSpan[],
  seconds: number,
): StageMoment => {
  const latest = startedBy(spans, seconds);
  const begun = lines.slice(0, latest + 1);
  const emotionOf = (speaker: KidsSpeaker): KidsEmotion =>
    begun.filter((line) => line.speaker === speaker).at(-1)?.emotion ?? "neutral";
  const span = spans[latest];
  const talking = span !== undefined && seconds < span.endSeconds;
  return {
    lineIndex: latest < 0 ? undefined : latest,
    speaking: talking ? lines[latest]?.speaker : undefined,
    emotions: { marumo: emotionOf("marumo"), macoro: emotionOf("macoro") },
  };
};

export const characterImage = (speaker: KidsSpeaker, emotion: KidsEmotion): string =>
  `kids/characters/${speaker}-${emotion}.png`;

const spanProblem = (spans: readonly SentenceSpan[]): string | undefined => {
  const backwards = spans.findIndex(
    (span, index) => index > 0 && span.startSeconds < (spans[index - 1]?.endSeconds ?? 0),
  );
  return backwards < 0 ? undefined : `line ${backwards + 1} starts before line ${backwards} ends`;
};

/** Why a scene's line timings cannot drive the stage: a missing scene, a count that differs from its lines, or overlap. */
export const dialogueTimingProblems = (scenes: readonly DialogueScene[], timings: SentenceTimings): string[] =>
  scenes.flatMap((scene) => {
    const spans = timings[scene.id];
    if (spans === undefined) return [`${scene.id}: no line timings`];
    if (spans.length !== scene.dialogue.length)
      return [`${scene.id}: ${scene.dialogue.length} lines but ${spans.length} timings`];
    const problem = spanProblem(spans);
    return problem === undefined ? [] : [`${scene.id}: ${problem}`];
  });

/** A lesson scene and its line timings, or nothing for a course without dialogue, which renders as before. */
export const dialogueFor = (courseId: string, sceneId: string, timings: SentenceTimings | undefined) => {
  const scene = findKidsCourse(courseId)?.scenes.find((candidate) => candidate.id === sceneId);
  return scene && timings ? { scene, spans: timings } : undefined;
};
