import { execFile } from "node:child_process";
import { stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { courses, VIDEO_RELEASE_TAG, videoFileName } from "@security-education/course";
import { planRelease, unmatchedFiles, type ReleaseFile } from "../src/releasePlan.ts";

const run = promisify(execFile);
const GH_QUERY_TIMEOUT_MS = 60_000;
// Every course's video goes up in one call, which can take hours on a home connection.
const GH_UPLOAD_TIMEOUT_MS = 4 * 60 * 60 * 1000;
const GH_MAX_OUTPUT_BYTES = 16 * 1024 * 1024;
const RELEASE_LIST_LIMIT = "1000";

const webPublicDir = fileURLToPath(new URL("../../web/public/", import.meta.url));

const gh = async (args: string[], timeoutMs: number): Promise<string> => {
  try {
    const { stdout } = await run("gh", args, { timeout: timeoutMs, maxBuffer: GH_MAX_OUTPUT_BYTES });
    return stdout;
  } catch (error) {
    throw new Error(`gh ${args.slice(0, 2).join(" ")} failed for release ${VIDEO_RELEASE_TAG}`, { cause: error });
  }
};

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

const isReleaseFile = (value: unknown): value is ReleaseFile =>
  isRecord(value) && typeof value.name === "string" && typeof value.size === "number";

const isTagged = (value: unknown): value is { tagName: string } => isRecord(value) && typeof value.tagName === "string";

type LocalVideo = ReleaseFile & { filePath: string };

const localVideo = async (courseId: string): Promise<LocalVideo> => {
  const filePath = path.join(webPublicDir, videoFileName(courseId));
  try {
    return { name: path.basename(filePath), size: (await stat(filePath)).size, filePath };
  } catch (error) {
    throw new Error(`${filePath} is missing. Run \`yarn video:render\` first.`, { cause: error });
  }
};

const releaseExists = async (): Promise<boolean> => {
  const listed: unknown = JSON.parse(
    await gh(["release", "list", "--limit", RELEASE_LIST_LIMIT, "--json", "tagName"], GH_QUERY_TIMEOUT_MS),
  );
  if (!Array.isArray(listed) || !listed.every(isTagged)) throw new Error("Unexpected output from gh release list");
  return listed.some((release) => release.tagName === VIDEO_RELEASE_TAG);
};

const publishedFiles = async (): Promise<ReleaseFile[]> => {
  const release: unknown = JSON.parse(
    await gh(["release", "view", VIDEO_RELEASE_TAG, "--json", "assets"], GH_QUERY_TIMEOUT_MS),
  );
  if (!isRecord(release) || !Array.isArray(release.assets) || !release.assets.every(isReleaseFile)) {
    throw new Error(`Unexpected output from gh release view ${VIDEO_RELEASE_TAG}`);
  }
  return release.assets;
};

const createRelease = async (): Promise<void> => {
  const notes = "Course videos. The site plays them from the tag named by VIDEO_RELEASE_TAG.";
  await gh(
    ["release", "create", VIDEO_RELEASE_TAG, "--title", VIDEO_RELEASE_TAG, "--notes", notes],
    GH_QUERY_TIMEOUT_MS,
  );
};

const uploadMissing = async (local: readonly LocalVideo[]): Promise<void> => {
  const { toUpload, conflicts } = planRelease(local, await publishedFiles());
  if (conflicts.length > 0) {
    throw new Error(
      `Release ${VIDEO_RELEASE_TAG} already serves different ${conflicts.join(", ")}. ` +
        "Set a new VIDEO_RELEASE_TAG in packages/course/src/index.ts and publish again.",
    );
  }
  if (toUpload.length === 0) return;
  const filePaths = local.filter((video) => toUpload.includes(video.name)).map((video) => video.filePath);
  await gh(["release", "upload", VIDEO_RELEASE_TAG, ...filePaths], GH_UPLOAD_TIMEOUT_MS);
};

const main = async (): Promise<void> => {
  const local = await Promise.all(courses.map((course) => localVideo(course.id)));
  if (!(await releaseExists())) await createRelease();
  await uploadMissing(local);
  const unmatched = unmatchedFiles(local, await publishedFiles());
  if (unmatched.length > 0) throw new Error(`Release ${VIDEO_RELEASE_TAG} still lacks ${unmatched.join(", ")}`);
  console.log(
    `${VIDEO_RELEASE_TAG}: all ${local.length} videos are published. Commit the tag with the durations and subtitles.`,
  );
};

await main();
