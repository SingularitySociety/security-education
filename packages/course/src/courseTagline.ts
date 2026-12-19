import type { Course } from "./types.ts";

/** The line under a course's title on its page and share image: the title card's subtitle, unless it only repeats the title. */
export const courseTagline = (course: Course): string => {
  const [titleScene] = course.scenes;
  const candidates = titleScene?.kind === "title" ? [titleScene.subtitle, titleScene.title] : [];
  return [...candidates, course.summary].find((text) => !text.includes(course.title)) ?? course.summary;
};
