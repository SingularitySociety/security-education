import type { Course } from "./types.ts";

/**
 * The courses a script works on: the default set when no id is given, otherwise exactly the named ones, from every
 * course that has a video. An unknown id stops the script rather than silently doing nothing for it.
 */
export const selectCourses = (
  requestedIds: readonly string[],
  defaults: readonly Course[],
  all: readonly Course[],
): Course[] => {
  if (requestedIds.length === 0) return [...defaults];
  const unknown = requestedIds.filter((id) => !all.some((course) => course.id === id));
  if (unknown.length > 0) throw new Error(`Unknown course id: ${unknown.join(", ")}`);
  return all.filter((course) => requestedIds.includes(course.id));
};
