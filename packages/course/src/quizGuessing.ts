import { QUIZ_QUESTION_COUNT } from "./drawQuiz.ts";
import { PASS_THRESHOLD_PERCENT, toScorePercent } from "./scoring.ts";
import type { QuizQuestion } from "./types.ts";

export type LengthStrategy = "shortest" | "middle" | "longest";
export const LENGTH_STRATEGIES: readonly LengthStrategy[] = ["shortest", "middle", "longest"];

const labelLength = (label: string): number => [...label].length;

const targetLength = (lengths: readonly number[], strategy: LengthStrategy): number => {
  const sorted = [...lengths].sort((left, right) => left - right);
  const index = { shortest: 0, middle: Math.floor((sorted.length - 1) / 2), longest: sorted.length - 1 }[strategy];
  return sorted[index] ?? 0;
};

// Ties are broken at random, so a tie with the key earns a share rather than a sure hit.
export const strategyHitChance = (question: QuizQuestion, strategy: LengthStrategy): number => {
  const lengths = question.choices.map((choice) => labelLength(choice.label));
  const target = targetLength(lengths, strategy);
  const tied = question.choices.filter((choice) => labelLength(choice.label) === target);
  return tied.some((choice) => choice.id === question.correctChoiceId) ? 1 / tied.length : 0;
};

export const minimumCorrectToPass = (questionCount: number): number =>
  Array.from({ length: questionCount + 1 }, (_, correct) => correct).find(
    (correct) => questionCount > 0 && toScorePercent(correct, questionCount) >= PASS_THRESHOLD_PERCENT,
  ) ?? questionCount + 1;

const passChance = (hitChances: readonly number[], needed: number): number => {
  const correctCountOdds = hitChances.reduce<number[]>(
    (odds, chance) =>
      odds.map((_, count) => (odds[count] ?? 0) * (1 - chance) + (count > 0 ? (odds[count - 1] ?? 0) * chance : 0)),
    [1, ...hitChances.map(() => 0)],
  );
  return correctCountOdds.slice(needed).reduce((sum, odds) => sum + odds, 0);
};

const subsets = (size: number, pick: number, start = 0): number[][] =>
  pick === 0
    ? [[]]
    : Array.from({ length: size - start - pick + 1 }, (_, offset) => start + offset).flatMap((first) =>
        subsets(size, pick - 1, first + 1).map((rest) => [first, ...rest]),
      );

// Averaged over every equally likely draw, as drawQuiz picks questions uniformly.
export const lengthStrategyPassChance = (
  pool: readonly QuizQuestion[],
  strategy: LengthStrategy,
  questionCount: number = QUIZ_QUESTION_COUNT,
): number => {
  const drawSize = Math.min(questionCount, pool.length);
  const hitChances = pool.map((question) => strategyHitChance(question, strategy));
  const draws = subsets(pool.length, drawSize);
  const needed = minimumCorrectToPass(drawSize);
  const total = draws.reduce(
    (sum, draw) =>
      sum +
      passChance(
        draw.map((index) => hitChances[index] ?? 0),
        needed,
      ),
    0,
  );
  return draws.length === 0 ? 0 : total / draws.length;
};
