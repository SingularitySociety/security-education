import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { kidsCourses, type QuizQuestion } from "../packages/course/src/index.ts";
import {
  LENGTH_STRATEGIES,
  lengthStrategyPassChance,
  minimumCorrectToPass,
  strategyHitChance,
} from "../packages/course/src/quizGuessing.ts";

// Picking blindly among three choices passes about 4.5% of the time; this leaves room above that, not much.
const MAX_LENGTH_GUESS_PASS_CHANCE = 0.1;
const CLOSE = 1e-9;

const question = (id: string, key: string, ...others: string[]): QuizQuestion => ({
  id,
  prompt: id,
  choices: [key, ...others].map((label, index) => ({ id: "abc"[index] ?? String(index), label })),
  correctChoiceId: "a",
  explanation: "",
});

describe("strategyHitChance", () => {
  it("hits only the strategy that matches the key's length", () => {
    const keyShortest = question("q", "あ", "ああ", "あああ");
    assert.equal(strategyHitChance(keyShortest, "shortest"), 1);
    assert.equal(strategyHitChance(keyShortest, "middle"), 0);
    assert.equal(strategyHitChance(keyShortest, "longest"), 0);
    assert.equal(strategyHitChance(question("q", "ああ", "あ", "あああ"), "middle"), 1);
    assert.equal(strategyHitChance(question("q", "あああ", "あ", "ああ"), "longest"), 1);
  });

  it("shares a tie with the key at random", () => {
    const allEqual = question("q", "ああ", "いい", "うう");
    LENGTH_STRATEGIES.forEach((strategy) => assert.ok(Math.abs(strategyHitChance(allEqual, strategy) - 1 / 3) < CLOSE));
    assert.equal(strategyHitChance(question("q", "ああ", "いい", "う"), "longest"), 1 / 2);
    assert.equal(strategyHitChance(question("q", "ああ", "いい", "う"), "shortest"), 0);
  });

  it("counts characters, not UTF-16 units", () => {
    assert.equal(strategyHitChance(question("q", "𠮷𠮷", "あああ", "あ"), "middle"), 1);
  });
});

describe("minimumCorrectToPass", () => {
  it("follows the pass threshold for a five-question quiz", () => {
    assert.equal(minimumCorrectToPass(5), 4);
  });

  it("cannot be passed with no questions", () => {
    assert.equal(minimumCorrectToPass(0), 1);
  });
});

describe("lengthStrategyPassChance", () => {
  const pool = (make: (index: number) => QuizQuestion) => Array.from({ length: 15 }, (_, index) => make(index));

  it("is certain when the key is always the longest", () => {
    const biased = pool((index) => question(`q${index}`, "あああ", "あ", "ああ"));
    assert.equal(lengthStrategyPassChance(biased, "longest"), 1);
    assert.equal(lengthStrategyPassChance(biased, "shortest"), 0);
  });

  it("equals a blind guess when every choice has the same length", () => {
    const even = pool((index) => question(`q${index}`, "ああ", "いい", "うう"));
    const blind = 5 * (1 / 3) ** 4 * (2 / 3) + (1 / 3) ** 5;
    LENGTH_STRATEGIES.forEach((strategy) =>
      assert.ok(Math.abs(lengthStrategyPassChance(even, strategy) - blind) < CLOSE),
    );
  });

  it("is zero for an empty pool", () => {
    assert.equal(lengthStrategyPassChance([], "middle"), 0);
  });
});

describe("kids quizzes cannot be passed by choice length alone", () => {
  kidsCourses.forEach((course) => {
    LENGTH_STRATEGIES.forEach((strategy) => {
      it(`${course.id}: always picking the ${strategy} choice`, () => {
        const chance = lengthStrategyPassChance(course.questionPool, strategy);
        assert.ok(chance <= MAX_LENGTH_GUESS_PASS_CHANCE, `${(chance * 100).toFixed(1)}% pass`);
      });
    });
  });
});
