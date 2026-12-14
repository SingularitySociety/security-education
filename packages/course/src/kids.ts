import type { Course, Scene } from "./types.ts";

export type KidsGrade = "elementary" | "junior-high";

export type KidsSpeaker = "marumo" | "macoro";

export type KidsEmotion = "neutral" | "happy" | "sad" | "angry" | "surprised" | "relaxed";

export type DialogueLine = {
  speaker: KidsSpeaker;
  emotion: KidsEmotion;
  text: string;
  // What the voice reads when the written text would be misread, such as a word in kanji with two readings.
  reading?: string;
};

export type DialogueScene = Scene & { dialogue: DialogueLine[] };

export type KidsCourse = Omit<Course, "scenes"> & { grade: KidsGrade; topic: string; scenes: DialogueScene[] };

export const KIDS_SPEAKER_NAMES: Record<KidsSpeaker, string> = { marumo: "マルモ", macoro: "マコロ" };

export const KIDS_GRADE_LABELS: Record<KidsGrade, string> = { elementary: "小学生", "junior-high": "中学生" };

/** The line a subtitle shows: who speaks, then what they say. */
export const dialogueCaption = (line: DialogueLine): string => `${KIDS_SPEAKER_NAMES[line.speaker]}「${line.text}」`;

/** What starts every subtitle of a line, so a line split over several cues still says who speaks. */
export const dialogueSpeakerPrefix = (line: DialogueLine): string => `${KIDS_SPEAKER_NAMES[line.speaker]}：`;

type SceneDraft = { id: string; kind: Scene["kind"] };

/** A scene told as a conversation; its narration is every line with its speaker, so the review reads as the conversation. */
export const dialogueScene = <Draft extends SceneDraft>(
  scene: Draft,
  dialogue: DialogueLine[],
): Draft & { narration: string; dialogue: DialogueLine[] } => ({
  ...scene,
  narration: dialogue.map(dialogueCaption).join(""),
  dialogue,
});

export const kidsCourseId = (grade: KidsGrade, topic: string): string => `kids-${grade}-${topic}`;

export const marumo = (emotion: KidsEmotion, text: string, reading?: string): DialogueLine =>
  reading === undefined ? { speaker: "marumo", emotion, text } : { speaker: "marumo", emotion, text, reading };

export const macoro = (emotion: KidsEmotion, text: string, reading?: string): DialogueLine =>
  reading === undefined ? { speaker: "macoro", emotion, text } : { speaker: "macoro", emotion, text, reading };
