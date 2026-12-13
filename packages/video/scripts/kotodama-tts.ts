import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { readAudio } from "avatarscript";
import type { DramaEmotion } from "../src/drama.ts";
import { KOTODAMA_URL, kotodamaAudio, kotodamaRequest } from "../src/kotodama.ts";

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

const cachedMp3 = async (cacheDir: string, body: string, apiKey: string): Promise<string> => {
  const file = path.join(cacheDir, `${createHash("sha256").update(body).digest("hex")}.mp3`);
  const cached = await readFile(file).catch(() => undefined);
  if (cached) return file;
  await mkdir(cacheDir, { recursive: true });
  await writeFile(file, await fetchMp3(body, apiKey));
  return file;
};

/** Speaks one line with Kotodama; the MP3 is cached by request so a rerun costs nothing. */
export const createKotodama = (voice: string, cacheDir: string) => {
  const apiKey = process.env.KOTODAMA_API_KEY;
  if (!apiKey) throw new Error("KOTODAMA_API_KEY is not set (environment or packages/video/.env)");
  return async (text: string, emotion: DramaEmotion): Promise<KotodamaSpeech> => {
    const body = JSON.stringify(kotodamaRequest(text, voice, emotion));
    const mp3 = await cachedMp3(path.join(cacheDir, "kotodama"), body, apiKey);
    return readAudio(mp3, SPEECH_SAMPLE_RATE_HZ);
  };
};
