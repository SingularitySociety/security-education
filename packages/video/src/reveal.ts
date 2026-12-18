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

export const itemRevealFrame = (
  scene: { itemsAtOnce?: true },
  index: number,
  count: number,
  narrationFrames: number,
): number => (scene.itemsAtOnce ? 0 : revealFrame(index, count, narrationFrames));
