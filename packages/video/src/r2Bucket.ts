import { checksumFromDigest, digestFromChecksum } from "./bucketChecksum.ts";
import type { VideoBucket } from "./publishVideos.ts";
import { safeErrorLine } from "./redact.ts";

/** Runs a command with the given environment and returns its standard output. */
export type CommandRunner = (
  command: string,
  args: string[],
  options: { env: Record<string, string | undefined>; timeoutMs: number },
) => Promise<string>;

export type R2Config = { accountId: string; bucket: string; accessKeyId: string; secretAccessKey: string };

export const AWS_QUERY_TIMEOUT_MS = 60_000;
// One video on a slow home connection.
export const AWS_UPLOAD_TIMEOUT_MS = 30 * 60 * 1000;
// The tag in the key changes with every batch, so a file at one address never changes.
export const VIDEO_CACHE_CONTROL = "public, max-age=31536000, immutable";

type S3Api = (args: string[], timeoutMs: number) => Promise<Record<string, unknown>>;

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

/** A JSON object, or undefined when the output is anything else; empty output (a bare listing) is an empty object. */
const parseObject = (stdout: string): Record<string, unknown> | undefined => {
  if (stdout.trim() === "") return {};
  try {
    const parsed: unknown = JSON.parse(stdout);
    return isRecord(parsed) && !Array.isArray(parsed) ? parsed : undefined;
  } catch {
    return undefined;
  }
};

const failureDetail = (error: unknown, secrets: readonly string[]): string => {
  const stderr = isRecord(error) && typeof error.stderr === "string" ? error.stderr : "";
  const code = isRecord(error) && (typeof error.code === "number" || typeof error.code === "string") ? error.code : "";
  const message = error instanceof Error ? error.message : "";
  return `exit ${code}: ${safeErrorLine(stderr === "" ? message : stderr, secrets)}`;
};

type RunOutcome = { stdout: string; detail?: undefined } | { stdout?: undefined; detail: string };

// Only what the CLI needs to start: an inherited AWS_SESSION_TOKEN, profile or config file would be signed into, or
// change, requests to R2.
const PASSED_THROUGH_ENV = ["PATH", "HOME", "TMPDIR"];

/** The whole environment of the `aws` child: an allowlist, never the parent's environment. */
export const awsEnv = (config: R2Config, parentEnv: Record<string, string | undefined>): Record<string, string> => ({
  ...Object.fromEntries(
    PASSED_THROUGH_ENV.flatMap((name) => {
      const value = parentEnv[name];
      return value === undefined ? [] : [[name, value]];
    }),
  ),
  AWS_ACCESS_KEY_ID: config.accessKeyId,
  AWS_SECRET_ACCESS_KEY: config.secretAccessKey,
  AWS_DEFAULT_REGION: "auto",
  AWS_CONFIG_FILE: "/dev/null",
  AWS_SHARED_CREDENTIALS_FILE: "/dev/null",
});

const s3apiFor = (config: R2Config, run: CommandRunner): S3Api => {
  const endpoint = `https://${config.accountId}.r2.cloudflarestorage.com`;
  const secrets = [config.accessKeyId, config.secretAccessKey];
  const env = awsEnv(config, process.env);
  return async (args, timeoutMs) => {
    const fullArgs = ["s3api", ...args, "--bucket", config.bucket, "--endpoint-url", endpoint, "--output", "json"];
    const failed = (detail: string): Error =>
      new Error(`aws s3api ${args.slice(0, 3).join(" ")} on bucket ${config.bucket} failed (${detail})`);
    // The raw child error is reduced to one redacted line and dropped: it carries the child's whole stderr.
    const outcome = await run("aws", fullArgs, { env, timeoutMs }).then(
      (stdout): RunOutcome => ({ stdout }),
      (error: unknown): RunOutcome => ({ detail: failureDetail(error, secrets) }),
    );
    if (outcome.detail !== undefined) throw failed(outcome.detail);
    const parsed = parseObject(outcome.stdout);
    if (parsed === undefined) throw failed("output is not a JSON object");
    return parsed;
  };
};

// `aws s3api list-objects-v2` fetches every page itself and prints only these. Any other field (a continuation
// token, a count, a truncation flag) means the listing may be partial, so it is refused rather than interpreted.
const LISTING_FIELDS = new Set(["Contents", "RequestCharged", "Prefix"]);

const keyUnder =
  (prefix: string) =>
  (item: unknown): string => {
    if (!isRecord(item) || typeof item.Key !== "string" || !item.Key.startsWith(prefix))
      throw new Error(`list-objects-v2 entry is not a key under ${prefix}`);
    return item.Key;
  };

/** Keys from a complete `list-objects-v2` listing of `prefix`; any other shape stops the publish. */
export const parseListing = (listed: Record<string, unknown>, prefix: string): string[] => {
  const unexpected = Object.keys(listed).filter((field) => !LISTING_FIELDS.has(field));
  if (unexpected.length > 0) throw new Error(`list-objects-v2 returned unexpected fields: ${unexpected.join(", ")}`);
  if (listed.Prefix !== undefined && listed.Prefix !== prefix)
    throw new Error(`list-objects-v2 listed ${String(listed.Prefix)} instead of ${prefix}`);
  if (listed.Contents === undefined) return [];
  if (!Array.isArray(listed.Contents)) throw new Error("list-objects-v2 Contents is not a list");
  return listed.Contents.map(keyUnder(prefix));
};

const putArgs = (key: string, filePath: string, digest: string): string[] => [
  ...["put-object", "--key", key, "--body", filePath, "--if-none-match", "*"],
  ...["--content-type", "video/mp4", "--cache-control", VIDEO_CACHE_CONTROL],
  ...["--checksum-sha256", checksumFromDigest(digest)],
];

/** The R2 bucket through the `aws` CLI; keys reach the child process only through its environment. */
export const r2Bucket = (config: R2Config, run: CommandRunner): VideoBucket => {
  const s3api = s3apiFor(config, run);
  return {
    listKeys: async (prefix) =>
      parseListing(await s3api(["list-objects-v2", "--prefix", prefix], AWS_QUERY_TIMEOUT_MS), prefix),
    digestOf: async (key) => {
      const head = await s3api(["head-object", "--key", key, "--checksum-mode", "ENABLED"], AWS_QUERY_TIMEOUT_MS);
      return digestFromChecksum(typeof head.ChecksumSHA256 === "string" ? head.ChecksumSHA256 : undefined);
    },
    putNew: async (key, video) => {
      await s3api(putArgs(key, video.filePath, video.digest), AWS_UPLOAD_TIMEOUT_MS);
    },
  };
};
