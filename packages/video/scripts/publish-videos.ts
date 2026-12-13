import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { courses, REPOSITORY_URL, VIDEO_RELEASE_TAG, videoFileName } from "@security-education/course";
import { publishVideos, type GhRunner } from "../src/publishVideos.ts";
import type { LocalVideo } from "../src/releasePlan.ts";

const run = promisify(execFile);
const GH_MAX_OUTPUT_BYTES = 16 * 1024 * 1024;

const webPublicDir = fileURLToPath(new URL("../../web/public/", import.meta.url));

const gh: GhRunner = async (args, timeoutMs) => {
  try {
    const { stdout } = await run("gh", args, { timeout: timeoutMs, maxBuffer: GH_MAX_OUTPUT_BYTES });
    return stdout;
  } catch (error) {
    throw new Error(`gh ${args.slice(0, 2).join(" ")} failed for release ${VIDEO_RELEASE_TAG}`, { cause: error });
  }
};

const sha256Of = async (filePath: string): Promise<string> => {
  const hash = createHash("sha256");
  await pipeline(createReadStream(filePath), hash);
  return `sha256:${hash.digest("hex")}`;
};

const localVideo = async (courseId: string): Promise<LocalVideo> => {
  const filePath = path.join(webPublicDir, videoFileName(courseId));
  const info = await stat(filePath).catch((error: unknown) => {
    throw new Error(`${filePath} is missing. Run \`yarn video:render\` first.`, { cause: error });
  });
  if (!info.isFile() || info.size === 0) throw new Error(`${filePath} is not a rendered video`);
  return { name: path.basename(filePath), digest: await sha256Of(filePath), filePath };
};

const main = async (): Promise<void> => {
  const local = await Promise.all(courses.map((course) => localVideo(course.id)));
  const repository = new URL(REPOSITORY_URL).pathname.replace(/^\//, "");
  await publishVideos({ gh, repository, tag: VIDEO_RELEASE_TAG }, local);
  console.log(
    `${VIDEO_RELEASE_TAG}: all ${local.length} videos are published. Commit the tag with the durations and subtitles.`,
  );
};

await main();
