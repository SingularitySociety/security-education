import { createHash } from "node:crypto";
import type { DramaEmotion } from "./drama.ts";

export const KOTODAMA_URL = "https://tts3.spiral-ai-app.com/api/tts_generate";

/** Bump when the request shape or its meaning changes, so older cached audio is not reused. */
export const KOTODAMA_CACHE_REVISION = 1;

/** Cache file name for one request: the same request at the same revision and URL reuses the audio. */
export const kotodamaCacheName = (body: string): string => {
  const key = JSON.stringify({ revision: KOTODAMA_CACHE_REVISION, url: KOTODAMA_URL, body });
  return `${createHash("sha256").update(key).digest("hex")}.mp3`;
};

/** Kotodama speaks a "decoration" (speaking style); our six emotions each map to one of its Japanese styles. */
export const KOTODAMA_DECORATION: Record<DramaEmotion, string> = {
  neutral: "neutral",
  happy: "happy",
  sad: "sad",
  angry: "angry",
  surprised: "surprised",
  relaxed: "friendly",
};

export type KotodamaRequest = { text: string; speaker_id: string; decoration_id: string; audio_format: "mp3" };

export const kotodamaRequest = (text: string, voice: string, emotion: DramaEmotion): KotodamaRequest => ({
  text,
  speaker_id: voice,
  decoration_id: KOTODAMA_DECORATION[emotion],
  audio_format: "mp3",
});

/** The first clip of a Kotodama reply, base64 MP3; undefined when the reply carries none. */
export const kotodamaAudio = (reply: unknown): string | undefined => {
  if (typeof reply !== "object" || reply === null || !("audios" in reply)) return undefined;
  const { audios } = reply;
  if (!Array.isArray(audios)) return undefined;
  const [first] = audios;
  return typeof first === "string" && first.length > 0 ? first : undefined;
};
