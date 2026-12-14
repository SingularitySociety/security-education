import {
  dialogueSpeakerPrefix,
  findKidsCourse,
  type DialogueLine,
  type DialogueScene,
  type KidsEmotion,
  type KidsSpeaker,
} from "@security-education/course";
import type { SentenceSpan, SentenceTimings, SubtitleScene } from "./subtitles.ts";
import type { VoiceDurations } from "./voice.ts";

// The scene audio ends at the last sample of its last line; this only absorbs rounding from probing the resampled file.
const AUDIO_END_TOLERANCE_SECONDS = 0.05;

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

const orderProblem = (spans: readonly SentenceSpan[]): string | undefined => {
  const backwards = spans.findIndex(
    (span, index) => span.endSeconds < span.startSeconds || span.startSeconds < (spans[index - 1]?.endSeconds ?? 0),
  );
  return backwards < 0
    ? undefined
    : `line ${backwards + 1} starts before the line before it ends, or ends before it starts`;
};

const lengthProblem = (spans: readonly SentenceSpan[], audioSeconds: number | undefined): string | undefined => {
  if (audioSeconds === undefined) return "no audio length";
  const lastEnd = spans.at(-1)?.endSeconds ?? 0;
  return lastEnd > audioSeconds + AUDIO_END_TOLERANCE_SECONDS
    ? `the last line ends at ${lastEnd}s, after the ${audioSeconds}s audio`
    : undefined;
};

const sceneTimingProblem = (scene: DialogueScene, timings: SentenceTimings, durations: VoiceDurations) => {
  const spans = timings[scene.id];
  if (spans === undefined) return "no line timings";
  if (spans.length !== scene.dialogue.length) return `${scene.dialogue.length} lines but ${spans.length} timings`;
  return orderProblem(spans) ?? lengthProblem(spans, durations[scene.id]);
};

/** Why line timings cannot drive a lesson: a missing scene, a wrong count, overlap, or a line past the scene's audio. */
export const dialogueTimingProblems = (
  scenes: readonly DialogueScene[],
  timings: SentenceTimings,
  durations: VoiceDurations,
): string[] =>
  scenes.flatMap((scene) => {
    const problem = sceneTimingProblem(scene, timings, durations);
    return problem === undefined ? [] : [`${scene.id}: ${problem}`];
  });

/** A lesson scene as subtitles: each line's own words, with its speaker's name to start every cue of it. */
export const dialogueSubtitleScene = (scene: DialogueScene): SubtitleScene => ({
  id: scene.id,
  sentences: scene.dialogue.map((line) => line.text),
  speakers: scene.dialogue.map(dialogueSpeakerPrefix),
});

/** A lesson scene and its line timings, or nothing for a course without dialogue, which renders as before. */
export const dialogueFor = (courseId: string, sceneId: string, timings: SentenceTimings | undefined) => {
  const scene = findKidsCourse(courseId)?.scenes.find((candidate) => candidate.id === sceneId);
  return scene && timings ? { scene, spans: timings } : undefined;
};
