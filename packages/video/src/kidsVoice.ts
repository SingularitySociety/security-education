import type { DialogueScene, KidsEmotion, KidsSpeaker } from "@security-education/course";
import type { SentenceSpan } from "./subtitles.ts";

/** Kotodama speakers: Marumo is a calm, mid-pitched teacher; Macoro, the student, is higher, so the two are told apart. */
export const KIDS_VOICES: Record<KidsSpeaker, string> = { marumo: "Mikko", macoro: "Kodama" };

export const KIDS_LINE_GAP_SECONDS = 0.35;

export type AudioClip = { samples: Float32Array; sampleRate: number };

export type JoinedClips = AudioClip & { spans: SentenceSpan[] };

const clipStarts = (clips: readonly AudioClip[], gapSamples: number): number[] =>
  clips.reduce<number[]>(
    (offsets, _clip, index) => [
      ...offsets,
      index === 0 ? 0 : (offsets.at(-1) ?? 0) + (clips[index - 1]?.samples.length ?? 0) + gapSamples,
    ],
    [],
  );

/** Puts the clips one after another with a pause between them, and says where each one sits, in seconds. */
export const joinClips = (clips: readonly AudioClip[], gapSeconds: number): JoinedClips => {
  const sampleRate = clips[0]?.sampleRate ?? 0;
  if (clips.some((clip) => clip.sampleRate !== sampleRate)) throw new Error("Clips must share one sample rate");
  const starts = clipStarts(clips, Math.round(gapSeconds * sampleRate));
  const total = clips.length === 0 ? 0 : (starts.at(-1) ?? 0) + (clips.at(-1)?.samples.length ?? 0);
  const samples = new Float32Array(total);
  clips.forEach((clip, index) => samples.set(clip.samples, starts[index]));
  const spans = clips.map((clip, index) => {
    const start = starts[index] ?? 0;
    return { startSeconds: start / sampleRate, endSeconds: (start + clip.samples.length) / sampleRate };
  });
  return { samples, sampleRate, spans };
};

export type VoiceRequest = { voice: string; text: string; emotion: KidsEmotion };

/** What Kotodama is asked to say for each line: the speaker's voice, the reading when one is given, and the face. */
export const voiceRequests = (scene: DialogueScene): VoiceRequest[] =>
  scene.dialogue.map((line) => ({
    voice: KIDS_VOICES[line.speaker],
    text: line.reading ?? line.text,
    emotion: line.emotion,
  }));

/** Speaks a scene's lines one at a time, in order, through `speak`, which is Kotodama in production. */
export const speakScene = async (
  scene: DialogueScene,
  speak: (request: VoiceRequest) => Promise<AudioClip>,
): Promise<AudioClip[]> => {
  const clips: AudioClip[] = [];
  for (const request of voiceRequests(scene)) {
    clips.push(await speak(request));
  }
  return clips;
};
