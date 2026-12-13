export type LocalVideo = { name: string; digest: string; filePath: string };

/** A video the bucket serves; `digest` is `sha256:<hex>`, or null when it was stored without a checksum. */
export type ServedVideo = { name: string; digest: string | null };

export type PublishPlan = {
  /** Local files the bucket does not have yet. */
  toUpload: string[];
  /** Files already served with other content: replacing them would change what the site plays now. */
  conflicts: string[];
};

const namesOf = (videos: readonly LocalVideo[]): string[] => videos.map((video) => video.name);

/** Decides what a publish does, never replacing a file the bucket already serves. */
export const planPublish = (local: readonly LocalVideo[], served: readonly ServedVideo[]): PublishPlan => {
  const servedByName = new Map(served.map((video) => [video.name, video]));
  const absent = local.filter((video) => !servedByName.has(video.name));
  const conflicts = local.filter((video) => {
    const servedVideo = servedByName.get(video.name);
    return servedVideo !== undefined && servedVideo.digest !== video.digest;
  });
  return { toUpload: namesOf(absent), conflicts: namesOf(conflicts) };
};

/** Local files the bucket does not serve with the same content. */
export const unmatchedFiles = (local: readonly LocalVideo[], served: readonly ServedVideo[]): string[] => {
  const servedKeys = new Set(served.map((video) => `${video.name}\n${video.digest}`));
  return namesOf(local.filter((video) => !servedKeys.has(`${video.name}\n${video.digest}`)));
};
