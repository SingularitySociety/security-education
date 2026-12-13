import { mkdir, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { readAudio } from "avatarscript";
import type { DramaEmotion } from "../src/drama.ts";
import { KOTODAMA_URL, kotodamaAudio, kotodamaCacheName, kotodamaRequest } from "../src/kotodama.ts";

const REQUEST_TIMEOUT_MS = 60_000;
const SPEECH_SAMPLE_RATE_HZ = 24_000;

export type KotodamaSpeech = { samples: Float32Array; sampleRate: number };

const fetchMp3 = async (body: string, apiKey: string): Promise<Buffer> => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(KOTODAMA_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-API-Key": apiKey },
      body,
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
    const audio = kotodamaAudio(await response.json());
    if (!audio) throw new Error("the reply has no audio");
    return Buffer.from(audio, "base64");
  } catch (error) {
    throw new Error(`Kotodama request to ${KOTODAMA_URL} failed: ${String(error)}`, { cause: error });
  } finally {
    clearTimeout(timer);
  }
};

const decodeCached = async (file: string): Promise<KotodamaSpeech | undefined> => {
  try {
    return await readAudio(file, SPEECH_SAMPLE_RATE_HZ);
  } catch {
    return undefined;
  }
};

/** Writes beside the target and renames, so an interrupted run never leaves a half-written MP3 under the final name. */
const writeAtomically = async (file: string, data: Buffer): Promise<void> => {
  const partial = `${file}.${process.pid}.partial`;
  await writeFile(partial, data);
  await rename(partial, file);
};

const speakCached = async (cacheDir: string, body: string, apiKey: string): Promise<KotodamaSpeech> => {
  const file = path.join(cacheDir, kotodamaCacheName(body));
  const cached = await decodeCached(file);
  if (cached) return cached;
  await mkdir(cacheDir, { recursive: true });
  await writeAtomically(file, await fetchMp3(body, apiKey));
  return readAudio(file, SPEECH_SAMPLE_RATE_HZ);
};

/** Speaks one line with Kotodama; the MP3 is cached by request so a rerun costs nothing. */
export const createKotodama = (voice: string, cacheDir: string) => {
  const apiKey = process.env.KOTODAMA_API_KEY;
  if (!apiKey) throw new Error("KOTODAMA_API_KEY is not set (environment or packages/video/.env)");
  return async (text: string, emotion: DramaEmotion): Promise<KotodamaSpeech> => {
    const body = JSON.stringify(kotodamaRequest(text, voice, emotion));
    return speakCached(path.join(cacheDir, "kotodama"), body, apiKey);
  };
};
