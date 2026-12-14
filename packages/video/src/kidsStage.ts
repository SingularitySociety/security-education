import type { DialogueLine, KidsEmotion, KidsSpeaker } from "@security-education/course";
import type { SentenceSpan } from "./subtitles.ts";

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
