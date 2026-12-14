import {
  courses,
  englishCourses,
  ENGLISH_VIDEO_TAG,
  KIDS_VIDEO_TAG,
  kidsCourses,
  VIDEO_RELEASE_TAG,
  type Course,
} from "@security-education/course";
import type { VideoEdition } from "./remakeHints.ts";

export type VideoEditionSpec = { tag: string; tagSetting: string; courses: readonly Course[] };

// Each edition has its own tag, so one can be published again without touching the others.
export const VIDEO_EDITIONS: Record<VideoEdition, VideoEditionSpec> = {
  ja: { tag: VIDEO_RELEASE_TAG, tagSetting: "VIDEO_RELEASE_TAG", courses },
  en: { tag: ENGLISH_VIDEO_TAG, tagSetting: "ENGLISH_VIDEO_TAG", courses: englishCourses },
  kids: { tag: KIDS_VIDEO_TAG, tagSetting: "KIDS_VIDEO_TAG", courses: kidsCourses },
};

/**
 * What to do when a served video must change: a new tag moves every video of the edition, so the subtitles of every
 * course in it are written again under that tag, and the whole edition is published.
 */
export const retagAdvice = (edition: VideoEdition): string => {
  const { tagSetting, courses: editionCourses } = VIDEO_EDITIONS[edition];
  const subtitles =
    edition === "ja" ? "yarn video:subtitles" : `yarn video:subtitles ${editionCourses.map((c) => c.id).join(" ")}`;
  const publish = edition === "ja" ? "yarn video:publish" : `yarn video:publish ${edition}`;
  return `Set a new ${tagSetting} in packages/course/src/index.ts, run \`${subtitles}\`, then \`${publish}\`.`;
};
