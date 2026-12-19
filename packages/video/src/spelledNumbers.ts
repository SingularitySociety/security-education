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

const ELEMENT_SEPARATORS = new Set([COMMA, "。", "！", "？", "」", "『", "「", "）", "（", " "]);

const elementBefore = (chars: readonly string[], commaIndex: number): string => {
  const separatorIndexes = chars.slice(0, commaIndex).map((char, index) => (ELEMENT_SEPARATORS.has(char) ? index : -1));
  return chars.slice(Math.max(-1, ...separatorIndexes) + 1, commaIndex).join("");
};

const textAfter = (chars: readonly string[], commaIndex: number): string => chars.slice(commaIndex + 1).join("");

/** True when the 「、」 at `commaIndex` sits between two digits of a spelled-out number, where a subtitle must not break. */
export const isCommaInsideSpelledNumber = (chars: readonly string[], commaIndex: number): boolean => {
  if (chars[commaIndex] !== COMMA) return false;
  const after = textAfter(chars, commaIndex);
  return DIGIT_WORDS.includes(elementBefore(chars, commaIndex)) && DIGIT_WORDS.some((word) => after.startsWith(word));
};
