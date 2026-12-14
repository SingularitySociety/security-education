import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderMedia, selectComposition } from "@remotion/renderer";
import { videoCourses } from "@security-education/course";
import { firstSecondsEndFrame } from "../src/drama.ts";
import { VIDEO_FPS } from "../src/voice.ts";
import { withBundle } from "./bundle.ts";

const AUDIO_BITRATE = "128k";
const OUTPUT_SCALE = 2 / 3;
const VIDEO_CRF = 26;
const PROGRESS_LOG_STEP_PERCENT = 10;
const PERCENT_SCALE = 100;

const outDir = fileURLToPath(new URL("../out/", import.meta.url));

/** `--first <seconds>` renders only the start, to check the opening drama without waiting for the whole course. */
const firstSecondsOf = (args: readonly string[]): number | undefined => {
  const index = args.indexOf("--first");
  if (index < 0) return undefined;
  const seconds = Number(args[index + 1]);
  if (!Number.isFinite(seconds) || seconds <= 0)
    throw new Error(`--first needs a number of seconds, got ${args[index + 1]}`);
  return seconds;
};

const outputFileFor = (courseId: string, firstSeconds: number | undefined): string =>
  path.join(outDir, firstSeconds === undefined ? `${courseId}.mp4` : `${courseId}-first.mp4`);

const lastFrameFor = (durationInFrames: number, firstSeconds: number | undefined): number =>
  firstSeconds === undefined ? durationInFrames - 1 : firstSecondsEndFrame(firstSeconds, VIDEO_FPS, durationInFrames);

const progressLogger = (courseId: string) => {
  const logged = new Set<number>();
  return ({ progress }: { progress: number }): void => {
    const step = Math.floor((progress * PERCENT_SCALE) / PROGRESS_LOG_STEP_PERCENT);
    if (!logged.has(step)) console.log(`${courseId}: ${step * PROGRESS_LOG_STEP_PERCENT}%`);
    logged.add(step);
  };
};

const renderPreview = async (serveUrl: string, courseId: string, firstSeconds: number | undefined): Promise<void> => {
  const inputProps = { courseId, sceneFrames: [] };
  const composition = await selectComposition({ serveUrl, id: courseId, inputProps });
  const endFrame = lastFrameFor(composition.durationInFrames, firstSeconds);
  const outputLocation = outputFileFor(courseId, firstSeconds);
  await renderMedia({
    serveUrl,
    composition,
    codec: "h264",
    audioBitrate: AUDIO_BITRATE,
    scale: OUTPUT_SCALE,
    crf: VIDEO_CRF,
    frameRange: [0, endFrame],
    inputProps,
    outputLocation,
    onProgress: progressLogger(courseId),
  });
  console.log(`${courseId}: wrote ${outputLocation}`);
};

const main = async (): Promise<void> => {
  const args = process.argv.slice(2);
  const firstSeconds = firstSecondsOf(args);
  const requested = args.filter((arg, index) => !arg.startsWith("--") && args[index - 1] !== "--first");
  if (requested.length === 0) throw new Error("Name the course(s) to preview, e.g. yarn video:preview phone-scams");
  const unknown = requested.filter((id) => !videoCourses.some((course) => course.id === id));
  if (unknown.length > 0) throw new Error(`Unknown course: ${unknown.join(", ")}`);
  await mkdir(outDir, { recursive: true });
  await withBundle(async (serveUrl) => {
    for (const courseId of requested) {
      await renderPreview(serveUrl, courseId, firstSeconds);
    }
  });
};

await main();
