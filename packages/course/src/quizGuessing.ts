import { QUIZ_QUESTION_COUNT } from "./drawQuiz.ts";
import { PASS_THRESHOLD_PERCENT, toScorePercent } from "./scoring.ts";
import type { QuizQuestion } from "./types.ts";

// With an even number of choices there are two middles; "middle" is the lower one.
export type LengthStrategy = "shortest" | "middle" | "upperMiddle" | "longest";
export const LENGTH_STRATEGIES: readonly LengthStrategy[] = ["shortest", "middle", "upperMiddle", "longest"];

const ASCII_LIMIT = 0x80;
const HALFWIDTH_KATAKANA = { first: 0xff61, last: 0xff9f };
const NARROW_WIDTH = 1;
const WIDE_WIDTH = 2;

const isNarrow = (codePoint: number): boolean =>
  codePoint < ASCII_LIMIT || (codePoint >= HALFWIDTH_KATAKANA.first && codePoint <= HALFWIDTH_KATAKANA.last);

// Measured as displayed: Latin letters and digits look half as long as kana and kanji beside them.
export const labelWidth = (label: string): number =>
  [...label].reduce((width, char) => width + (isNarrow(char.codePointAt(0) ?? 0) ? NARROW_WIDTH : WIDE_WIDTH), 0);

const targetLength = (lengths: readonly number[], strategy: LengthStrategy): number => {
  const sorted = [...lengths].sort((left, right) => left - right);
  const index = {
    shortest: 0,
    middle: Math.floor((sorted.length - 1) / 2),
    upperMiddle: Math.ceil((sorted.length - 1) / 2),
    longest: sorted.length - 1,
  }[strategy];
  return sorted[index] ?? 0;
};

// Ties are broken at random, so a tie with the key earns a share rather than a sure hit.
export const strategyHitChance = (question: QuizQuestion, strategy: LengthStrategy): number => {
  const lengths = question.choices.map((choice) => labelWidth(choice.label));
  const target = targetLength(lengths, strategy);
  const tied = question.choices.filter((choice) => labelWidth(choice.label) === target);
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

const drawPassChance = (hitChances: readonly number[], draw: readonly number[], needed: number): number =>
  passChance(
    draw.map((index) => hitChances[index] ?? 0),
    needed,
  );

// Averaged over every equally likely draw, as drawQuiz picks questions uniformly; the count is clamped as drawQuiz's slice does.
export const lengthStrategyPassChance = (
  pool: readonly QuizQuestion[],
  strategy: LengthStrategy,
  questionCount: number = QUIZ_QUESTION_COUNT,
): number => {
  const drawSize = pool.slice(0, Math.max(0, questionCount)).length;
  const hitChances = pool.map((question) => strategyHitChance(question, strategy));
  const draws = subsets(pool.length, drawSize);
  const needed = minimumCorrectToPass(drawSize);
  const total = draws.reduce((sum, draw) => sum + drawPassChance(hitChances, draw, needed), 0);
  return total / draws.length;
};
