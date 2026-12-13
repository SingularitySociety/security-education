import { planRelease, unmatchedFiles, type LocalVideo, type PublishedAsset } from "./releasePlan.ts";

/** Runs `gh` with the given arguments and returns its standard output. */
export type GhRunner = (args: string[], timeoutMs: number) => Promise<string>;

export type PublishTarget = {
  gh: GhRunner;
  /** `host/owner/name` of the repository the site's player downloads from, so `GH_HOST` cannot redirect a publish. */
  repository: string;
  tag: string;
};

type ReleaseView = { isDraft: boolean; assets: PublishedAsset[] };

export const GH_QUERY_TIMEOUT_MS = 60_000;
// Every course's video can go up in one call, which can take hours on a home connection.
export const GH_UPLOAD_TIMEOUT_MS = 4 * 60 * 60 * 1000;
const RELEASE_LIST_LIMIT = "1000";

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

const isPublishedAsset = (value: unknown): value is PublishedAsset =>
  isRecord(value) &&
  typeof value.name === "string" &&
  typeof value.state === "string" &&
  (typeof value.digest === "string" || value.digest === null);

const isReleaseView = (value: unknown): value is ReleaseView =>
  isRecord(value) &&
  typeof value.isDraft === "boolean" &&
  Array.isArray(value.assets) &&
  value.assets.every(isPublishedAsset);

const isTagged = (value: unknown): value is { tagName: string } => isRecord(value) && typeof value.tagName === "string";

const ghFor = (target: PublishTarget, args: string[], timeoutMs: number): Promise<string> =>
  target.gh([...args, "--repo", target.repository], timeoutMs);

const releaseExists = async (target: PublishTarget): Promise<boolean> => {
  const args = ["release", "list", "--limit", RELEASE_LIST_LIMIT, "--json", "tagName"];
  const listed: unknown = JSON.parse(await ghFor(target, args, GH_QUERY_TIMEOUT_MS));
  if (!Array.isArray(listed) || !listed.every(isTagged)) throw new Error("Unexpected output from gh release list");
  return listed.some((release) => release.tagName === target.tag);
};

const viewRelease = async (target: PublishTarget): Promise<ReleaseView> => {
  const args = ["release", "view", target.tag, "--json", "isDraft,assets"];
  const release: unknown = JSON.parse(await ghFor(target, args, GH_QUERY_TIMEOUT_MS));
  if (!isReleaseView(release)) throw new Error(`Unexpected output from gh release view ${target.tag}`);
  if (release.isDraft) throw new Error(`Release ${target.tag} is a draft, so the site cannot download from it`);
  return release;
};

const createRelease = async (target: PublishTarget): Promise<void> => {
  const notes = "Course videos. The site plays them from the tag named by VIDEO_RELEASE_TAG.";
  await ghFor(target, ["release", "create", target.tag, "--title", target.tag, "--notes", notes], GH_QUERY_TIMEOUT_MS);
};

const upload = async (target: PublishTarget, local: readonly LocalVideo[], names: readonly string[]): Promise<void> => {
  if (names.length === 0) return;
  const filePaths = local.filter((video) => names.includes(video.name)).map((video) => video.filePath);
  await ghFor(target, ["release", "upload", target.tag, ...filePaths], GH_UPLOAD_TIMEOUT_MS);
};

const conflictMessage = (tag: string, conflicts: readonly string[]): string =>
  `Release ${tag} already serves different ${conflicts.join(", ")}. ` +
  "Set a new VIDEO_RELEASE_TAG in packages/course/src/index.ts and publish again.";

const unfinishedMessage = (tag: string, unfinished: readonly string[]): string =>
  `Release ${tag} has unfinished uploads: ${unfinished.join(", ")}. Once no other publish is running, ` +
  `delete them with \`gh release delete-asset ${tag} <name>\` and publish again, or use a new VIDEO_RELEASE_TAG.`;

// Anything but a plain path segment would end the URL early (`#`, `?`) or move it to another folder (`/`).
const SAFE_RELEASE_TAG = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

export const isSafeReleaseTag = (tag: string): boolean => SAFE_RELEASE_TAG.test(tag);

/** `gh --repo` form of a repository web address, host included. */
export const repositoryArgument = (repositoryUrl: string): string => {
  const url = new URL(repositoryUrl);
  return `${url.host}${url.pathname.replace(/\/$/, "")}`;
};

/** Uploads what the release lacks, never replacing a served asset, then checks the release serves every local file. */
export const publishVideos = async (target: PublishTarget, local: readonly LocalVideo[]): Promise<void> => {
  if (!isSafeReleaseTag(target.tag)) throw new Error(`Release tag "${target.tag}" cannot be one segment of a URL`);
  if (!(await releaseExists(target))) await createRelease(target);
  const plan = planRelease(local, (await viewRelease(target)).assets);
  if (plan.conflicts.length > 0) throw new Error(conflictMessage(target.tag, plan.conflicts));
  if (plan.unfinished.length > 0) throw new Error(unfinishedMessage(target.tag, plan.unfinished));
  await upload(target, local, plan.toUpload);
  const unmatched = unmatchedFiles(local, (await viewRelease(target)).assets);
  if (unmatched.length > 0) throw new Error(`Release ${target.tag} still does not serve ${unmatched.join(", ")}`);
};
