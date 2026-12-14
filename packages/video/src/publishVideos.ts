import { isSafeReleaseTag } from "@security-education/course";
import { planPublish, unmatchedFiles, type LocalVideo, type ServedVideo } from "./publishPlan.ts";

/** The store the site plays videos from, addressed by `<tag>/<file>` keys. */
export type VideoBucket = {
  listKeys: (prefix: string) => Promise<string[]>;
  /** `sha256:<hex>` recorded when the object was stored, or null when it has none. */
  digestOf: (key: string) => Promise<string | null>;
  /** Stores the file only if the key is free, and has the store check the body against `video.digest`. */
  putNew: (key: string, video: LocalVideo) => Promise<void>;
};

/** `tagSetting` is the constant to change when the tag must move on (Japanese and English have their own). */
export type PublishTarget = { bucket: VideoBucket; tag: string; tagSetting?: string };

// Each lookup is one child process, so a large batch is looked up a few at a time.
export const HEAD_BATCH_SIZE = 8;

const inBatches = async <T, R>(items: readonly T[], size: number, apply: (item: T) => Promise<R>): Promise<R[]> => {
  const batches = Array.from({ length: Math.ceil(items.length / size) }, (_, index) =>
    items.slice(index * size, (index + 1) * size),
  );
  return batches.reduce<Promise<R[]>>(
    async (done, batch) => [...(await done), ...(await Promise.all(batch.map(apply)))],
    Promise.resolve([]),
  );
};

/** The local files the bucket already has under the tag; other objects are never looked at. */
const servedVideos = async (target: PublishTarget, local: readonly LocalVideo[]): Promise<ServedVideo[]> => {
  const prefix = `${target.tag}/`;
  const wanted = new Set(local.map((video) => `${prefix}${video.name}`));
  const keys = (await target.bucket.listKeys(prefix)).filter((key) => wanted.has(key));
  return inBatches(keys, HEAD_BATCH_SIZE, async (key) => ({
    name: key.slice(prefix.length),
    digest: await target.bucket.digestOf(key),
  }));
};

const upload = async (target: PublishTarget, local: readonly LocalVideo[], names: readonly string[]): Promise<void> => {
  const videos = local.filter((video) => names.includes(video.name));
  await videos.reduce(async (previous, video) => {
    await previous;
    await target.bucket.putNew(`${target.tag}/${video.name}`, video);
  }, Promise.resolve());
};

const conflictMessage = (target: PublishTarget, conflicts: readonly string[]): string => {
  const courseIds = conflicts.map((name) => name.replace(/\.mp4$/u, ""));
  const tagSetting = target.tagSetting ?? "VIDEO_RELEASE_TAG";
  return (
    `${target.tag}/ already serves different ${conflicts.join(", ")}. ` +
    `Set a new ${tagSetting} in packages/course/src/index.ts, run \`yarn video:subtitles ${courseIds.join(" ")}\` ` +
    "and publish again."
  );
};

/** Uploads what the bucket lacks under the tag, never replacing a served file, then checks it serves every local file. */
export const publishVideos = async (target: PublishTarget, local: readonly LocalVideo[]): Promise<void> => {
  if (!isSafeReleaseTag(target.tag))
    throw new Error(`Video tag "${target.tag}" must be lowercase letters, digits, ".", "_" or "-"`);
  const plan = planPublish(local, await servedVideos(target, local));
  if (plan.conflicts.length > 0) throw new Error(conflictMessage(target, plan.conflicts));
  await upload(target, local, plan.toUpload);
  const unmatched = unmatchedFiles(local, await servedVideos(target, local));
  if (unmatched.length > 0) throw new Error(`${target.tag}/ still does not serve ${unmatched.join(", ")}`);
};
