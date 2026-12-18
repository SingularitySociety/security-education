import type { CourseLanguage } from "@security-education/course";
import { SCENE_LEAD_IN_FRAMES } from "./voice.ts";

const FIRST_REVEAL_SHARE = 0.12;
const LAST_REVEAL_SHARE = 0.8;

export const revealFrame = (index: number, count: number, narrationFrames: number): number => {
  if (count <= 1) return SCENE_LEAD_IN_FRAMES;
  const share = FIRST_REVEAL_SHARE + ((LAST_REVEAL_SHARE - FIRST_REVEAL_SHARE) * index) / (count - 1);
  return SCENE_LEAD_IN_FRAMES + Math.round(narrationFrames * share);
};

/** English narration explains each address at length, so every address is shown from the start to stay ahead of it. */
export const urlRowRevealFrame = (
  language: CourseLanguage,
  index: number,
  rowCount: number,
  narrationFrames: number,
): number => (language === "en" ? 0 : revealFrame(index + 1, rowCount + 1, narrationFrames));

const AFTER_HARM_SCENE = /^(after(-|$)|contacts$)/;

/** English "after it happened" slides name each contact while the card is still hidden, so they show every item at once. */
export const showsEveryItemAtOnce = (language: CourseLanguage, sceneId: string): boolean =>
  language === "en" && AFTER_HARM_SCENE.test(sceneId);

export const itemRevealFrame = (
  language: CourseLanguage,
  sceneId: string,
  index: number,
  count: number,
  narrationFrames: number,
): number => (showsEveryItemAtOnce(language, sceneId) ? 0 : revealFrame(index, count, narrationFrames));
