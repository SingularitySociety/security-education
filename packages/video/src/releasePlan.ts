export type ReleaseFile = { name: string; size: number };

export type ReleasePlan = {
  /** Local files the release does not have yet. */
  toUpload: string[];
  /** Files the release already holds with a different size: replacing them would change what the site plays now. */
  conflicts: string[];
};

/** Decides what a publish uploads, never overwriting a file a release already serves. */
export const planRelease = (local: readonly ReleaseFile[], published: readonly ReleaseFile[]): ReleasePlan => {
  const publishedSizes = new Map(published.map((file) => [file.name, file.size]));
  const toUpload = local.filter((file) => !publishedSizes.has(file.name)).map((file) => file.name);
  const conflicts = local
    .filter((file) => publishedSizes.has(file.name) && publishedSizes.get(file.name) !== file.size)
    .map((file) => file.name);
  return { toUpload, conflicts };
};

/** Local files the release still lacks, or holds with a different size, after an upload. */
export const unmatchedFiles = (local: readonly ReleaseFile[], published: readonly ReleaseFile[]): string[] => {
  const { toUpload, conflicts } = planRelease(local, published);
  return [...toUpload, ...conflicts];
};
