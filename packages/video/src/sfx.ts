import { conversationNotesKind, type Scene } from "@security-education/course";
import { senderOf, type Drama, type DramaManifest } from "./drama.ts";
import { revealFrame } from "./reveal.ts";

export const sfxDir = "sfx";

export type SoundEffect = "ringtone" | "stop" | "opening" | "red-flag" | "notify";

export const sfxFileName = (effect: SoundEffect): string => `${sfxDir}/${effect}.wav`;

/** Loudness of each effect under narration, as a share of full volume. */
export const SFX_VOLUME: Record<SoundEffect, number> = {
  ringtone: 0.55,
  stop: 0.8,
  opening: 0.6,
  "red-flag": 0.25,
  notify: 0.5,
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

/** Where the ring starts in a drama: a moment of silence first, so it does not begin on the very first frame. */
export const DRAMA_RING_START_SECONDS = 0.3;

/** A message chimes just before its text is read, so the sound does not cover the first word. */
export const NOTIFY_LEAD_SECONDS = 0.5;

export type DramaSoundCue = { effect: SoundEffect; startSeconds: number; durationSeconds?: number };

const arrivalCues = (drama: Drama, manifest: DramaManifest): DramaSoundCue[] => {
  if (drama.channel === "message") {
    const sender = senderOf(drama)?.id;
    const messages = manifest.lines.filter((line) => line.speaker === sender);
    return messages.map((line) => ({
      effect: "notify",
      startSeconds: Math.max(0, line.startSeconds - NOTIFY_LEAD_SECONDS),
    }));
  }
  const firstLineSeconds = manifest.lines[0]?.startSeconds ?? 0;
  const durationSeconds = Math.max(firstLineSeconds - DRAMA_RING_START_SECONDS, 0);
  return [{ effect: "ringtone", startSeconds: DRAMA_RING_START_SECONDS, durationSeconds }];
};

/** The effects a drama plays: the call rings or each message chimes, then the hit that stops the scene. */
export const dramaSoundCues = (drama: Drama, manifest: DramaManifest): DramaSoundCue[] => [
  ...arrivalCues(drama, manifest),
  { effect: "stop", startSeconds: manifest.stopSeconds },
];
