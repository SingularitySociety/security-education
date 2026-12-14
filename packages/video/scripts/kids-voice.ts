import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { toWav } from "avatarscript";
import { voiceFileName, type KidsCourse } from "@security-education/course";
import { joinClips, KIDS_LINE_GAP_SECONDS, speakScene, type AudioClip, type VoiceRequest } from "../src/kidsVoice.ts";
import { sentenceTimingsFileName, type SentenceTimings } from "../src/subtitles.ts";
import { durationsFileName, type VoiceDurations } from "../src/voice.ts";
import { probeDurationSeconds, runTool } from "./audioTools.ts";
import { createKotodama } from "./kotodama-tts.ts";

const SAMPLE_RATE_HZ = 48000;

const kotodamaSpeaker =
  (cacheDir: string) =>
  (request: VoiceRequest): Promise<AudioClip> =>
    createKotodama(request.voice, cacheDir)(request.text, request.emotion);

const writeSceneAudio = async (clips: AudioClip[], wavPath: string, workDir: string) => {
  const joined = joinClips(clips, KIDS_LINE_GAP_SECONDS);
  const rawPath = path.join(workDir, `${path.basename(wavPath)}.raw.wav`);
  await writeFile(rawPath, toWav(joined));
  await runTool("ffmpeg", ["-y", "-loglevel", "error", "-i", rawPath, "-ar", String(SAMPLE_RATE_HZ), wavPath]);
  return { seconds: await probeDurationSeconds(wavPath), spans: joined.spans };
};

const writeJson = (filePath: string, value: unknown): Promise<void> =>
  writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`);

type CoursePaths = { publicDir: string; workDir: string; cacheDir: string };

/** Each line is read by its speaker's Kotodama voice; every request is cached, so a rerun costs only what changed. */
export const synthesizeKidsCourse = async (course: KidsCourse, { publicDir, workDir, cacheDir }: CoursePaths) => {
  await mkdir(path.join(publicDir, path.dirname(voiceFileName(course.id, "x"))), { recursive: true });
  const durations: VoiceDurations = {};
  const sentenceTimings: SentenceTimings = {};
  for (const scene of course.scenes) {
    const wavPath = path.join(publicDir, voiceFileName(course.id, scene.id));
    const voice = await writeSceneAudio(await speakScene(scene, kotodamaSpeaker(cacheDir)), wavPath, workDir);
    durations[scene.id] = voice.seconds;
    sentenceTimings[scene.id] = voice.spans;
  }
  await writeJson(path.join(publicDir, durationsFileName(course.id)), durations);
  await writeJson(path.join(publicDir, sentenceTimingsFileName(course.id)), sentenceTimings);
  const totalSeconds = Object.values(durations).reduce((sum, seconds) => sum + seconds, 0);
  console.log(`${course.id}: ${course.scenes.length} scenes, dialogue ${totalSeconds.toFixed(1)}s`);
};
