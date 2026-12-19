import type { Course } from "./types.ts";

/** The tagline on a course's share image: the title card's subtitle, unless it is blank or only repeats the title. */
export const courseTagline = (course: Course): string => {
  const [titleScene] = course.scenes;
  const candidates = titleScene?.kind === "title" ? [titleScene.subtitle, titleScene.title] : [];
  return (
    [...candidates, course.summary].find((text) => text.trim().length > 0 && !text.includes(course.title)) ??
    course.summary
  );
};
