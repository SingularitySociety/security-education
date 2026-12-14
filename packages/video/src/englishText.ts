// About two lines of an English subtitle; longer sentences are split into several cues.
export const ENGLISH_MAX_CUE_CHARS = 84;

const SENTENCE_END = /(?<=[.!?]["')\]]?)\s+(?=\S)/u;
const CLAUSE_END = /(?<=[,;:.!?]["')\]]?)\s+(?=\S)/u;

const words = (text: string): string[] => text.split(/\s+/u).filter((word) => word.length > 0);

/** The narration's sentences, in order: a sentence ends at `.`, `!` or `?` followed by a space. */
export const englishSentences = (narration: string): string[] =>
  narration
    .trim()
    .split(SENTENCE_END)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 0);

const packed = (pieces: readonly string[], maxChars: number): string[] =>
  pieces.reduce<string[]>((chunks, piece) => {
    const last = chunks.at(-1);
    if (last !== undefined && last.length + 1 + piece.length <= maxChars)
      return [...chunks.slice(0, -1), `${last} ${piece}`];
    return [...chunks, piece];
  }, []);

/** Cue texts for one sentence: whole clauses where they fit, otherwise whole words; a word is never cut. */
export const splitEnglishSentence = (sentence: string, maxChars: number = ENGLISH_MAX_CUE_CHARS): string[] => {
  const clauses = words(sentence).join(" ").split(CLAUSE_END);
  const pieces = clauses.flatMap((clause) => (clause.length <= maxChars ? [clause] : packed(words(clause), maxChars)));
  return packed(pieces, maxChars).filter((chunk) => chunk.length > 0);
};
