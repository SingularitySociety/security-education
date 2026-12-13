export type LocalVideo = { name: string; digest: string; filePath: string };

/** A release asset as `gh release view --json assets` reports it; `digest` is `sha256:<hex>`. */
export type PublishedAsset = { name: string; digest: string | null; state: string };

export type ReleasePlan = {
  /** Local files to upload: absent from the release, or left unfinished by an interrupted upload. */
  toUpload: string[];
  /** Assets an interrupted upload left behind (never served), to delete before uploading again. */
  unfinished: string[];
  /** Assets already served with other content: replacing them would change what the site plays now. */
  conflicts: string[];
};

const UPLOADED_STATE = "uploaded";

const isServed = (asset: PublishedAsset): boolean => asset.state === UPLOADED_STATE;

const namesOf = (videos: readonly LocalVideo[]): string[] => videos.map((video) => video.name);

/** Decides what a publish does, never replacing an asset a release already serves. */
export const planRelease = (local: readonly LocalVideo[], published: readonly PublishedAsset[]): ReleasePlan => {
  const publishedByName = new Map(published.map((asset) => [asset.name, asset]));
  const absent = local.filter((video) => !publishedByName.has(video.name));
  const unfinished = local.filter((video) => {
    const asset = publishedByName.get(video.name);
    return asset !== undefined && !isServed(asset);
  });
  const conflicts = local.filter((video) => {
    const asset = publishedByName.get(video.name);
    return asset !== undefined && isServed(asset) && asset.digest !== video.digest;
  });
  return {
    toUpload: namesOf([...absent, ...unfinished]),
    unfinished: namesOf(unfinished),
    conflicts: namesOf(conflicts),
  };
};

/** Local files the release does not serve with the same content. */
export const unmatchedFiles = (local: readonly LocalVideo[], published: readonly PublishedAsset[]): string[] => {
  const served = new Set(published.filter(isServed).map((asset) => `${asset.name}\n${asset.digest}`));
  return namesOf(local.filter((video) => !served.has(`${video.name}\n${video.digest}`)));
};
