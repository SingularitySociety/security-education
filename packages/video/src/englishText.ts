// About two lines of an English subtitle; longer sentences are split into several cues.
export const ENGLISH_MAX_CUE_CHARS = 84;

const SENTENCE_END = /(?<=[.!?]["')\]]?)\s+(?=\S)/u;

const words = (text: string): string[] => text.split(/\s+/u).filter((word) => word.length > 0);

/** The narration's sentences, in order: a sentence ends at `.`, `!` or `?` followed by a space. */
export const englishSentences = (narration: string): string[] =>
  narration
    .trim()
    .split(SENTENCE_END)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 0);

const CLAUSE_CLOSE = /[,;:.!?]["')\]]?$/u;
// A chunk may close early at a clause end once it holds this share of an even split.
const MIN_CLAUSE_FILL = 0.5;
// A last cue shorter than this flashes by, so it joins the cue before when both fit.
const SHORT_TAIL_CHARS = 25;

const mergeShortTail = (chunks: string[], maxChars: number): string[] => {
  const tail = chunks.at(-1);
  const before = chunks.at(-2);
  if (tail === undefined || before === undefined || tail.length >= SHORT_TAIL_CHARS) return chunks;
  const joined = `${before} ${tail}`;
  return joined.length <= maxChars ? [...chunks.slice(0, -2), joined] : chunks;
};

/**
 * Cue texts for one sentence, of about even length so none flashes by: a cue closes once it reaches an even share,
 * or earlier at a clause end; it never passes `maxChars` unless one word is longer, and a word is never cut.
 */
export const splitEnglishSentence = (sentence: string, maxChars: number = ENGLISH_MAX_CUE_CHARS): string[] => {
  const text = words(sentence).join(" ");
  if (text.length <= maxChars) return text.length === 0 ? [] : [text];
  const evenShare = text.length / Math.ceil(text.length / maxChars);
  const chunks = words(text).reduce<string[]>((built, word) => {
    const last = built.at(-1);
    if (last === undefined) return [word];
    const closesClause = CLAUSE_CLOSE.test(last) && last.length >= evenShare * MIN_CLAUSE_FILL;
    if (last.length >= evenShare || closesClause || last.length + 1 + word.length > maxChars) return [...built, word];
    return [...built.slice(0, -1), `${last} ${word}`];
  }, []);
  return mergeShortTail(chunks, maxChars);
};
