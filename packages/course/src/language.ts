export type CourseLanguage = "ja" | "en";

export const ENGLISH_COURSE_PREFIX = "en-";

/** English courses reuse the Japanese course's id behind this prefix, so every per-course file name stays distinct. */
export const courseLanguage = (courseId: string): CourseLanguage =>
  courseId.startsWith(ENGLISH_COURSE_PREFIX) ? "en" : "ja";
