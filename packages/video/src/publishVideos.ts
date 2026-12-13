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

export type PublishTarget = { bucket: VideoBucket; tag: string };

const servedVideos = async (target: PublishTarget): Promise<ServedVideo[]> => {
  const prefix = `${target.tag}/`;
  const keys = await target.bucket.listKeys(prefix);
  return Promise.all(
    keys.map(async (key) => ({ name: key.slice(prefix.length), digest: await target.bucket.digestOf(key) })),
  );
};

const upload = async (target: PublishTarget, local: readonly LocalVideo[], names: readonly string[]): Promise<void> => {
  const videos = local.filter((video) => names.includes(video.name));
  await videos.reduce(async (previous, video) => {
    await previous;
    await target.bucket.putNew(`${target.tag}/${video.name}`, video);
  }, Promise.resolve());
};

const conflictMessage = (tag: string, conflicts: readonly string[]): string =>
  `${tag}/ already serves different ${conflicts.join(", ")}. ` +
  "Set a new VIDEO_RELEASE_TAG in packages/course/src/index.ts, run `yarn video:subtitles` for it and publish again.";

/** Uploads what the bucket lacks under the tag, never replacing a served file, then checks it serves every local file. */
export const publishVideos = async (target: PublishTarget, local: readonly LocalVideo[]): Promise<void> => {
  if (!isSafeReleaseTag(target.tag))
    throw new Error(`Video tag "${target.tag}" must be lowercase letters, digits, ".", "_" or "-"`);
  const plan = planPublish(local, await servedVideos(target));
  if (plan.conflicts.length > 0) throw new Error(conflictMessage(target.tag, plan.conflicts));
  await upload(target, local, plan.toUpload);
  const unmatched = unmatchedFiles(local, await servedVideos(target));
  if (unmatched.length > 0) throw new Error(`${target.tag}/ still does not serve ${unmatched.join(", ")}`);
};
