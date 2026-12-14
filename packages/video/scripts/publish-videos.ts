import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import {
  courses,
  ENGLISH_VIDEO_TAG,
  englishCourses,
  VIDEO_RELEASE_TAG,
  videoFileName,
} from "@security-education/course";
import type { Course } from "@security-education/course";
import { r2Bucket, type CommandRunner } from "../src/r2Bucket.ts";
import { assertNoNodeDebug } from "../src/nodeDebug.ts";
import { parsePublishArgs, remakeCommand, type VideoEdition } from "../src/remakeHints.ts";
import { publishVideos, type VideoBucket } from "../src/publishVideos.ts";
import type { LocalVideo } from "../src/publishPlan.ts";

const AWS_MAX_OUTPUT_BYTES = 16 * 1024 * 1024;

const webPublicDir = fileURLToPath(new URL("../../web/public/", import.meta.url));

const requireEnv = (name: string): string => {
  const value = process.env[name];
  if (value === undefined || value === "") throw new Error(`${name} is not set in packages/video/.env`);
  return value;
};

const runCommand: CommandRunner = async (command, args, { env, timeoutMs }) => {
  const { stdout } = await promisify(execFile)(command, args, {
    env,
    timeout: timeoutMs,
    maxBuffer: AWS_MAX_OUTPUT_BYTES,
  });
  return stdout;
};

const loggingBucket = (bucket: VideoBucket): VideoBucket => ({
  ...bucket,
  putNew: async (key, video) => {
    await bucket.putNew(key, video);
    console.log(`uploaded ${key}`);
  },
});

const configuredBucket = (): VideoBucket =>
  loggingBucket(
    r2Bucket(
      {
        accountId: requireEnv("R2_ACCOUNT_ID"),
        bucket: requireEnv("R2_BUCKET"),
        accessKeyId: requireEnv("R2_ACCESS_KEY_ID"),
        secretAccessKey: requireEnv("R2_SECRET_ACCESS_KEY"),
      },
      runCommand,
    ),
  );

const sha256Of = async (filePath: string): Promise<string> => {
  const hash = createHash("sha256");
  await pipeline(createReadStream(filePath), hash);
  return `sha256:${hash.digest("hex")}`;
};

const localVideo = async (courseId: string): Promise<LocalVideo> => {
  const filePath = path.join(webPublicDir, videoFileName(courseId));
  const info = await stat(filePath).catch((error: unknown) => {
    throw new Error(`${filePath} is missing. Run \`${remakeCommand("render", courseId)}\` first.`, { cause: error });
  });
  if (!info.isFile() || info.size === 0) throw new Error(`${filePath} is not a rendered video`);
  return { name: path.basename(filePath), digest: await sha256Of(filePath), filePath };
};

// Each language has its own tag, so English videos can be published again without touching the Japanese ones.
const EDITIONS: Record<VideoEdition, { tag: string; tagSetting: string; courses: readonly Course[] }> = {
  ja: { tag: VIDEO_RELEASE_TAG, tagSetting: "VIDEO_RELEASE_TAG", courses },
  en: { tag: ENGLISH_VIDEO_TAG, tagSetting: "ENGLISH_VIDEO_TAG", courses: englishCourses },
};

const publishEdition = async (bucket: VideoBucket, edition: VideoEdition): Promise<void> => {
  const { tag, tagSetting, courses: editionCourses } = EDITIONS[edition];
  const local = await Promise.all(editionCourses.map((course) => localVideo(course.id)));
  await publishVideos({ bucket, tag, tagSetting }, local);
  console.log(`${tag}: all ${local.length} videos are published. Commit the tag with the durations and subtitles.`);
};

const main = async (): Promise<void> => {
  assertNoNodeDebug(process.env.NODE_DEBUG);
  const editions = parsePublishArgs(process.argv.slice(2));
  const bucket = configuredBucket();
  for (const edition of editions) {
    await publishEdition(bucket, edition);
  }
};

await main();
