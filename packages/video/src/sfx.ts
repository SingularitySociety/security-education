import { conversationNotesKind, type Scene } from "@security-education/course";
import { revealFrame } from "./reveal.ts";

export const sfxDir = "sfx";

export type SoundEffect = "ringtone" | "stop" | "opening" | "red-flag";

export const sfxFileName = (effect: SoundEffect): string => `${sfxDir}/${effect}.wav`;

/** Loudness of each effect under narration, as a share of full volume. */
export const SFX_VOLUME: Record<SoundEffect, number> = {
  ringtone: 0.55,
  stop: 0.8,
  opening: 0.6,
  "red-flag": 0.25,
};

export const RINGTONE_ONE_RING_SECONDS = 2;

export type SoundCue = { effect: SoundEffect; fromFrame: number; durationFrames?: number };

const redFlagCount = (scene: Scene): number => {
  switch (scene.kind) {
    case "email":
    case "sms":
      return scene.redFlags.length;
    case "conversation":
      return conversationNotesKind(scene) === "redFlags" ? scene.redFlags.length : 0;
    default:
      return 0;
  }
};

const redFlagCues = (scene: Scene, narrationFrames: number): SoundCue[] => {
  const count = redFlagCount(scene);
  return Array.from({ length: count }, (_, index) => ({
    effect: "red-flag",
    fromFrame: revealFrame(index, count, narrationFrames),
  }));
};

const openingCues = (scene: Scene, sceneIndex: number): SoundCue[] =>
  sceneIndex === 0 && scene.kind === "title" ? [{ effect: "opening", fromFrame: 0 }] : [];

const ringCues = (scene: Scene, fps: number): SoundCue[] =>
  scene.kind === "conversation" && scene.channel === "phone"
    ? [{ effect: "ringtone", fromFrame: 0, durationFrames: Math.round(RINGTONE_ONE_RING_SECONDS * fps) }]
    : [];

/** The effects a course scene plays, in frames from the start of the scene. */
export const sceneSoundCues = (scene: Scene, sceneIndex: number, narrationFrames: number, fps: number): SoundCue[] => [
  ...openingCues(scene, sceneIndex),
  ...ringCues(scene, fps),
  ...redFlagCues(scene, narrationFrames),
];
