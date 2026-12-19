// Narration spells phone numbers one digit at a time, joined by 「、」, so the voice reads them digit by digit.
const DIGIT_WORDS = [
  "シャープ",
  "いち",
  "にい",
  "にー",
  "に",
  "さん",
  "よん",
  "ごう",
  "ご",
  "ろく",
  "なな",
  "はち",
  "きゅう",
  "ゼロ",
  "ぜろ",
  "れい",
];
const COMMA = "、";
// A digit word stands alone when what comes before it is not part of a word: the start, punctuation, or a speaker label.
const WORD_CHARACTER = /[\p{L}\p{N}]/u;

const endsWithWholeDigitWord = (before: string): boolean =>
  DIGIT_WORDS.some((word) => before.endsWith(word) && !WORD_CHARACTER.test(before.slice(0, -word.length).at(-1) ?? ""));

/** True when the 「、」 at `commaIndex` sits between two digits of a spelled-out number, where a subtitle must not break. */
export const isCommaInsideSpelledNumber = (chars: readonly string[], commaIndex: number): boolean => {
  if (chars[commaIndex] !== COMMA) return false;
  const after = chars.slice(commaIndex + 1).join("");
  return (
    endsWithWholeDigitWord(chars.slice(0, commaIndex).join("")) && DIGIT_WORDS.some((word) => after.startsWith(word))
  );
};
