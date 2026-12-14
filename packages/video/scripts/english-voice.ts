import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { createTts, toWav } from "avatarscript";
import type { Speech, TextToSpeech } from "avatarscript";
import { voiceFileName } from "@security-education/course";
import type { Course } from "@security-education/course";
import { placeInSequence } from "../src/drama.ts";
import { englishSentences } from "../src/englishText.ts";
import { ENGLISH_NARRATION_MODEL, ENGLISH_NARRATOR_VOICE, ENGLISH_SENTENCE_GAP_SECONDS } from "../src/englishVoice.ts";
import { sentenceTimingsFileName, type SentenceTimings } from "../src/subtitles.ts";
import { durationsFileName, type VoiceDurations } from "../src/voice.ts";
import { withTimeout } from "../src/withTimeout.ts";
import { probeDurationSeconds, runTool } from "./audioTools.ts";

const SAMPLE_RATE_HZ = 48000;
const TTS_TIMEOUT_MS = 90_000;

export const englishNarrator = (cacheDir: string): TextToSpeech =>
  createTts({ provider: "elevenlabs", voice: ENGLISH_NARRATOR_VOICE, model: ENGLISH_NARRATION_MODEL, cacheDir });

/** `context` names the course and scene or line, so a failed request says which one to make again. */
export const speakEnglish = async (
  tts: TextToSpeech,
  text: string,
  previousText: string | undefined,
  context: string,
): Promise<Speech> =>
  withTimeout(
    tts.synthesize({ text, lang: "en", emotion: "neutral", previousText }),
    TTS_TIMEOUT_MS,
    `${context}: "${text}"`,
  ).then(
    (speech) => speech,
    (error: unknown) => {
      throw new Error(`${context} failed (${tts.provider}): ${String(error)}`, { cause: error });
    },
  );

const joinWithGaps = (speeches: readonly Speech[], gapSeconds: number): Float32Array => {
  const sampleRate = speeches[0]?.sampleRate ?? SAMPLE_RATE_HZ;
  const gap = new Float32Array(Math.round(gapSeconds * sampleRate));
  const parts = speeches.flatMap((speech, index) => (index === 0 ? [speech.samples] : [gap, speech.samples]));
  const samples = new Float32Array(parts.reduce((length, part) => length + part.length, 0));
  parts.reduce((offset, part) => {
    samples.set(part, offset);
    return offset + part.length;
  }, 0);
  return samples;
};

/** One scene's narration, sentence by sentence, with each sentence's place in the audio. */
const synthesizeScene = async (
  tts: TextToSpeech,
  narration: string,
  wavPath: string,
  workDir: string,
  context: string,
) => {
  const sentences = englishSentences(narration);
  const speeches: Speech[] = [];
  for (const [index, sentence] of sentences.entries()) {
    speeches.push(await speakEnglish(tts, sentence, sentences[index - 1], `${context} sentence ${index}`));
  }
  const sampleRate = speeches[0]?.sampleRate ?? SAMPLE_RATE_HZ;
  const rawPath = path.join(workDir, `${path.basename(wavPath)}.raw.wav`);
  await writeFile(rawPath, toWav({ samples: joinWithGaps(speeches, ENGLISH_SENTENCE_GAP_SECONDS), sampleRate }));
  await runTool("ffmpeg", ["-y", "-loglevel", "error", "-i", rawPath, "-ar", String(SAMPLE_RATE_HZ), wavPath]);
  const lengths = speeches.map((speech) => speech.samples.length / speech.sampleRate);
  return {
    seconds: await probeDurationSeconds(wavPath),
    spans: placeInSequence(lengths, 0, ENGLISH_SENTENCE_GAP_SECONDS),
  };
};

export const synthesizeEnglishCourse = async (
  tts: TextToSpeech,
  course: Course,
  publicDir: string,
  workDir: string,
): Promise<void> => {
  await mkdir(path.join(publicDir, path.dirname(voiceFileName(course.id, "x"))), { recursive: true });
  const durations: VoiceDurations = {};
  const sentenceTimings: SentenceTimings = {};
  for (const scene of course.scenes) {
    const voice = await synthesizeScene(
      tts,
      scene.narration,
      path.join(publicDir, voiceFileName(course.id, scene.id)),
      workDir,
      `${course.id}/${scene.id}`,
    );
    durations[scene.id] = voice.seconds;
    sentenceTimings[scene.id] = voice.spans;
  }
  await writeFile(path.join(publicDir, durationsFileName(course.id)), `${JSON.stringify(durations, null, 2)}\n`);
  await writeFile(
    path.join(publicDir, sentenceTimingsFileName(course.id)),
    `${JSON.stringify(sentenceTimings, null, 2)}\n`,
  );
  const totalSeconds = Object.values(durations).reduce((sum, seconds) => sum + seconds, 0);
  console.log(`${course.id}: ${course.scenes.length} scenes, narration ${totalSeconds.toFixed(1)}s`);
};
