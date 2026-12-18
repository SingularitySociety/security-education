import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { courses, englishCourses, kidsCourses, type QuizQuestion } from "../packages/course/src/index.ts";
import {
  LENGTH_STRATEGIES,
  lengthStrategyPassChance,
  minimumCorrectToPass,
  labelWidth,
  strategyHitChance,
} from "../packages/course/src/quizGuessing.ts";

// Picking blindly passes about 4.5% of the time with three choices, less with four; this leaves room above that, not much.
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

  it("tells the two middles apart when there are four choices", () => {
    const fourChoices = (key: string): QuizQuestion => ({
      ...question("q", key),
      choices: [key, "x", "xx", "xxx", "xxxx"]
        .filter((label, index) => index === 0 || label.length !== key.length)
        .map((label, index) => ({ id: "abcd"[index] ?? String(index), label })),
    });
    assert.equal(strategyHitChance(fourChoices("xx"), "middle"), 1);
    assert.equal(strategyHitChance(fourChoices("xx"), "upperMiddle"), 0);
    assert.equal(strategyHitChance(fourChoices("xxx"), "upperMiddle"), 1);
    assert.equal(strategyHitChance(fourChoices("xxx"), "middle"), 0);
    assert.equal(strategyHitChance(question("q", "ああ", "あ", "あああ"), "upperMiddle"), 1);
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

  it("counts Latin letters and digits as half the width of kana", () => {
    assert.equal(strategyHitChance(question("q", "IDとパス", "あああああ", "ああああああ"), "shortest"), 1);
    assert.equal(strategyHitChance(question("q", "ＩＤとパス", "あああああ", "ああああああ"), "shortest"), 1 / 2);
  });
});

describe("labelWidth", () => {
  it("counts kana and kanji as two and ASCII or halfwidth katakana as one", () => {
    assert.equal(labelWidth("あ漢"), 4);
    assert.equal(labelWidth("ID 12"), 5);
    assert.equal(labelWidth("ｱｲ"), 2);
    assert.equal(labelWidth("ＩＤ"), 4);
    assert.equal(labelWidth(""), 0);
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

  it("draws the whole pool when it is smaller than the quiz", () => {
    const sure = (index: number) => question(`q${index}`, "あああ", "あ", "ああ");
    const miss = (index: number) => question(`q${index}`, "あ", "ああ", "あああ");
    assert.equal(lengthStrategyPassChance([0, 1, 2].map(sure).concat(miss(3)), "longest"), 0);
    assert.equal(lengthStrategyPassChance([0, 1, 2, 3].map(sure), "longest"), 1);
  });

  it("clamps the question count the way drawing does", () => {
    const sure = Array.from({ length: 4 }, (_, index) => question(`q${index}`, "あああ", "あ", "ああ"));
    assert.equal(lengthStrategyPassChance(sure, "longest", -1), 0);
    assert.equal(lengthStrategyPassChance(sure, "longest", 1.5), 1);
  });
});

describe("kids and English quizzes cannot be passed by choice length alone", () => {
  [...kidsCourses, ...englishCourses].forEach((course) => {
    LENGTH_STRATEGIES.forEach((strategy) => {
      it(`${course.id}: always picking the ${strategy} choice`, () => {
        const chance = lengthStrategyPassChance(course.questionPool, strategy);
        assert.ok(chance <= MAX_LENGTH_GUESS_PASS_CHANCE, `${(chance * 100).toFixed(1)}% pass`);
      });
    });
  });
});

// Japanese courses whose quizzes still pass on choice length; take an id out once its quiz is fixed, never add one.
const LENGTH_GUESS_PENDING: ReadonlySet<string> = new Set([
  "after-data-leak",
  "ai-agents-at-work",
  "ai-voice-impersonation",
  "api-security",
  "backup-recovery",
  "boss-impersonation",
  "browser-data-theft",
  "browser-extensions",
  "chat-impersonation",
  "cloud-basics",
  "data-disposal",
  "ddos-continuity",
  "digital-legacy",
  "email-before-send",
  "exposed-entry-points",
  "fake-billing",
  "fake-job-offers",
  "fake-police",
  "fake-side-jobs",
  "financial-support-takeover",
  "home-network",
  "incident-first-response",
  "incident-reporting",
  "insider-threat",
  "install-sources",
  "intrusion-detection",
  "investment-romance-scams",
  "it-environment",
  "it-inventory",
  "kids-games",
  "logging-basics",
  "master-account",
  "mfa-methods",
  "online-scams",
  "ot-iot-sites",
  "outside-work",
  "p2p-trade-scams",
  "passwords",
  "paste-commands",
  "patching",
  "payroll-takeover",
  "phishing",
  "phone-scams",
  "protect-parents",
  "ransomware-before-encryption",
  "realtime-phishing",
  "secrets-in-code",
  "secure-design",
  "sextortion",
  "shopping-site-scams",
  "smishing",
  "suppliers",
  "supply-chain-breach",
  "support-desk-identity",
  "tracking-stalkerware",
  "web-app-security",
]);

const passesOnLength = (questionPool: readonly QuizQuestion[]): boolean =>
  LENGTH_STRATEGIES.some((strategy) => lengthStrategyPassChance(questionPool, strategy) > MAX_LENGTH_GUESS_PASS_CHANCE);

describe("Japanese quizzes cannot be passed by choice length alone", () => {
  courses
    .filter((course) => !LENGTH_GUESS_PENDING.has(course.id))
    .forEach((course) => {
      LENGTH_STRATEGIES.forEach((strategy) => {
        it(`${course.id}: always picking the ${strategy} choice`, () => {
          const chance = lengthStrategyPassChance(course.questionPool, strategy);
          assert.ok(chance <= MAX_LENGTH_GUESS_PASS_CHANCE, `${(chance * 100).toFixed(1)}% pass`);
        });
      });
    });
});

describe("the pending list names only Japanese courses that still pass on length", () => {
  [...LENGTH_GUESS_PENDING].forEach((id) => {
    it(id, () => {
      const course = courses.find((candidate) => candidate.id === id);
      assert.ok(course, `${id} is not a Japanese course`);
      assert.ok(passesOnLength(course.questionPool), `${id} is fixed: take it out of LENGTH_GUESS_PENDING`);
    });
  });
});
