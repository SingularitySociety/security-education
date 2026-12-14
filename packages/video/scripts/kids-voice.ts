import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { toWav } from "avatarscript";
import { voiceFileName, type DialogueScene, type KidsCourse } from "@security-education/course";
import { joinClips, KIDS_LINE_GAP_SECONDS, KIDS_VOICES, type AudioClip } from "../src/kidsVoice.ts";
import type { SentenceTimings } from "../src/subtitles.ts";
import { durationsFileName, type VoiceDurations } from "../src/voice.ts";
import { sentenceTimingsFileName } from "../src/subtitles.ts";
import { probeDurationSeconds, runTool } from "./audioTools.ts";
import { createKotodama } from "./kotodama-tts.ts";

const SAMPLE_RATE_HZ = 48000;

type Speakers = Record<keyof typeof KIDS_VOICES, ReturnType<typeof createKotodama>>;

const speakScene = async (speakers: Speakers, scene: DialogueScene): Promise<AudioClip[]> => {
  const clips: AudioClip[] = [];
  for (const line of scene.dialogue) {
    clips.push(await speakers[line.speaker](line.reading ?? line.text, line.emotion));
  }
  return clips;
};

const writeSceneAudio = async (clips: AudioClip[], wavPath: string, workDir: string) => {
  const joined = joinClips(clips, KIDS_LINE_GAP_SECONDS);
  const rawPath = path.join(workDir, `${path.basename(wavPath)}.raw.wav`);
  await writeFile(rawPath, toWav(joined));
  await runTool("ffmpeg", ["-y", "-loglevel", "error", "-i", rawPath, "-ar", String(SAMPLE_RATE_HZ), wavPath]);
  return { seconds: await probeDurationSeconds(wavPath), spans: joined.spans };
};

/** Each line is read by its speaker's Kotodama voice; every request is cached, so a rerun costs only what changed. */
export const synthesizeKidsCourse = async (
  course: KidsCourse,
  publicDir: string,
  workDir: string,
  cacheDir: string,
): Promise<void> => {
  const speakers: Speakers = {
    marumo: createKotodama(KIDS_VOICES.marumo, cacheDir),
    macoro: createKotodama(KIDS_VOICES.macoro, cacheDir),
  };
  await mkdir(path.join(publicDir, path.dirname(voiceFileName(course.id, "x"))), { recursive: true });
  const durations: VoiceDurations = {};
  const sentenceTimings: SentenceTimings = {};
  for (const scene of course.scenes) {
    const wavPath = path.join(publicDir, voiceFileName(course.id, scene.id));
    const voice = await writeSceneAudio(await speakScene(speakers, scene), wavPath, workDir);
    durations[scene.id] = voice.seconds;
    sentenceTimings[scene.id] = voice.spans;
  }
  await writeFile(path.join(publicDir, durationsFileName(course.id)), `${JSON.stringify(durations, null, 2)}\n`);
  await writeFile(
    path.join(publicDir, sentenceTimingsFileName(course.id)),
    `${JSON.stringify(sentenceTimings, null, 2)}\n`,
  );
  const totalSeconds = Object.values(durations).reduce((sum, seconds) => sum + seconds, 0);
  console.log(`${course.id}: ${course.scenes.length} scenes, dialogue ${totalSeconds.toFixed(1)}s`);
};
