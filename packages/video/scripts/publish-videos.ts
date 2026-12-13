import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { courses, VIDEO_RELEASE_TAG, videoFileName } from "@security-education/course";
import { checksumFromDigest, digestFromChecksum } from "../src/bucketChecksum.ts";
import { publishVideos, type VideoBucket } from "../src/publishVideos.ts";
import type { LocalVideo } from "../src/publishPlan.ts";

const run = promisify(execFile);
const AWS_MAX_OUTPUT_BYTES = 16 * 1024 * 1024;
const AWS_QUERY_TIMEOUT_MS = 60_000;
// One video on a slow home connection.
const AWS_UPLOAD_TIMEOUT_MS = 30 * 60 * 1000;
// The tag in the key changes with every batch, so a file at one address never changes.
const VIDEO_CACHE_CONTROL = "public, max-age=31536000, immutable";

const webPublicDir = fileURLToPath(new URL("../../web/public/", import.meta.url));

const requireEnv = (name: string): string => {
  const value = process.env[name];
  if (value === undefined || value === "") throw new Error(`${name} is not set in packages/video/.env`);
  return value;
};

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

const parseJson = (stdout: string): Record<string, unknown> => {
  const parsed: unknown = stdout.trim() === "" ? {} : JSON.parse(stdout);
  if (!isRecord(parsed)) throw new Error("Unexpected output from aws s3api");
  return parsed;
};

type S3Api = (args: string[], timeoutMs: number) => Promise<Record<string, unknown>>;

const r2S3Api = (): S3Api => {
  const bucket = requireEnv("R2_BUCKET");
  const endpoint = `https://${requireEnv("R2_ACCOUNT_ID")}.r2.cloudflarestorage.com`;
  const env = {
    ...process.env,
    AWS_ACCESS_KEY_ID: requireEnv("R2_ACCESS_KEY_ID"),
    AWS_SECRET_ACCESS_KEY: requireEnv("R2_SECRET_ACCESS_KEY"),
    AWS_DEFAULT_REGION: "auto",
  };
  return async (args, timeoutMs) => {
    const fullArgs = ["s3api", ...args, "--bucket", bucket, "--endpoint-url", endpoint, "--output", "json"];
    try {
      const { stdout } = await run("aws", fullArgs, { env, timeout: timeoutMs, maxBuffer: AWS_MAX_OUTPUT_BYTES });
      return parseJson(stdout);
    } catch (error) {
      throw new Error(`aws s3api ${args.slice(0, 3).join(" ")} failed on bucket ${bucket}`, { cause: error });
    }
  };
};

const listKeysWith =
  (s3api: S3Api): VideoBucket["listKeys"] =>
  async (prefix) => {
    const listed = await s3api(["list-objects-v2", "--prefix", prefix], AWS_QUERY_TIMEOUT_MS);
    const contents = Array.isArray(listed.Contents) ? listed.Contents : [];
    return contents.flatMap((item: unknown) => (isRecord(item) && typeof item.Key === "string" ? [item.Key] : []));
  };

const digestOfWith =
  (s3api: S3Api): VideoBucket["digestOf"] =>
  async (key) => {
    const head = await s3api(["head-object", "--key", key, "--checksum-mode", "ENABLED"], AWS_QUERY_TIMEOUT_MS);
    return digestFromChecksum(typeof head.ChecksumSHA256 === "string" ? head.ChecksumSHA256 : undefined);
  };

const putNewWith =
  (s3api: S3Api): VideoBucket["putNew"] =>
  async (key, video) => {
    const args = ["put-object", "--key", key, "--body", video.filePath, "--if-none-match", "*"];
    const headers = ["--content-type", "video/mp4", "--cache-control", VIDEO_CACHE_CONTROL];
    await s3api([...args, ...headers, "--checksum-sha256", checksumFromDigest(video.digest)], AWS_UPLOAD_TIMEOUT_MS);
    console.log(`uploaded ${key}`);
  };

const r2Bucket = (): VideoBucket => {
  const s3api = r2S3Api();
  return { listKeys: listKeysWith(s3api), digestOf: digestOfWith(s3api), putNew: putNewWith(s3api) };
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
  await publishVideos({ bucket: r2Bucket(), tag: VIDEO_RELEASE_TAG }, local);
  console.log(
    `${VIDEO_RELEASE_TAG}: all ${local.length} videos are published. Commit the tag with the durations and subtitles.`,
  );
};

await main();
