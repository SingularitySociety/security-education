import { courseLanguage } from "@security-education/course";

export type RemakeStep = "voice" | "drama" | "render" | "subtitles";

/** The command that makes one course's missing file again, for that course only; Kotodama only for Japanese dramas. */
export const remakeCommand = (step: RemakeStep, courseId: string): string => {
  if (step === "drama" && courseLanguage(courseId) === "ja") return `yarn video:drama ${courseId} --kotodama`;
  return `yarn video:${step} ${courseId}`;
};

export type VideoEdition = "ja" | "en" | "kids";

const EDITIONS: readonly VideoEdition[] = ["ja", "en", "kids"];

const isEdition = (value: string): value is VideoEdition => EDITIONS.some((edition) => edition === value);

/** Which edition's videos to publish: Japanese by default, so a Japanese release never needs the other files. */
export const parsePublishArgs = (args: readonly string[]): VideoEdition[] => {
  const unknown = args.filter((arg) => !isEdition(arg));
  if (unknown.length > 0) throw new Error(`Unknown edition: ${unknown.join(", ")} (use any of ja, en and kids)`);
  const editions = EDITIONS.filter((edition) => args.includes(edition));
  return editions.length === 0 ? ["ja"] : editions;
};
