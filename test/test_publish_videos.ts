import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { HEAD_BATCH_SIZE, publishVideos, type VideoBucket } from "../packages/video/src/publishVideos.ts";

const TAG = "videos-test";

const local = [
  { name: "a.mp4", digest: "sha256:aa", filePath: "/v/a.mp4" },
  { name: "b.mp4", digest: "sha256:bb", filePath: "/v/b.mp4" },
];

type FakeOptions = { putFails?: boolean; putIsLost?: boolean };

/** A stand-in for the R2 bucket that keeps objects in memory and records every call. */
const fakeBucket = (objects: Map<string, string | null>, options: FakeOptions = {}) => {
  const calls: string[] = [];
  const bucket: VideoBucket = {
    listKeys: async (prefix) => {
      calls.push(`list ${prefix}`);
      return [...objects.keys()].filter((key) => key.startsWith(prefix));
    },
    digestOf: async (key) => {
      calls.push(`head ${key}`);
      return objects.get(key) ?? null;
    },
    putNew: async (key, video) => {
      calls.push(`put ${key}`);
      if (options.putFails) throw new Error("upload failed");
      if (objects.has(key)) throw new Error("PreconditionFailed");
      if (!options.putIsLost) objects.set(key, video.digest);
    },
  };
  return { bucket, calls };
};

const puts = (calls: readonly string[]): string[] => calls.filter((call) => call.startsWith("put "));

describe("publishVideos", () => {
  it("uploads every video under the tag into an empty bucket", async () => {
    const objects = new Map<string, string | null>();
    const { bucket, calls } = fakeBucket(objects);
    await publishVideos({ bucket, tag: TAG }, local);
    assert.deepEqual(puts(calls), [`put ${TAG}/a.mp4`, `put ${TAG}/b.mp4`]);
    assert.equal(objects.get(`${TAG}/b.mp4`), "sha256:bb");
  });

  it("uploads only what is missing and ignores other tags", async () => {
    const objects = new Map<string, string | null>([
      [`${TAG}/a.mp4`, "sha256:aa"],
      ["videos-old/b.mp4", "sha256:old"],
    ]);
    const { bucket, calls } = fakeBucket(objects);
    await publishVideos({ bucket, tag: TAG }, local);
    assert.deepEqual(puts(calls), [`put ${TAG}/b.mp4`]);
    assert.equal(objects.get("videos-old/b.mp4"), "sha256:old");
  });

  it("stops without uploading when a served file has other content", async () => {
    const { bucket, calls } = fakeBucket(new Map([[`${TAG}/a.mp4`, "sha256:zz"]]));
    await assert.rejects(
      publishVideos({ bucket, tag: TAG }, local),
      /already serves different a\.mp4.*new VIDEO_RELEASE_TAG/,
    );
    assert.deepEqual(puts(calls), []);
  });

  it("treats a served file without a checksum as different", async () => {
    const { bucket, calls } = fakeBucket(new Map([[`${TAG}/b.mp4`, null]]));
    await assert.rejects(publishVideos({ bucket, tag: TAG }, local), /already serves different b\.mp4/);
    assert.deepEqual(puts(calls), []);
  });

  it("refuses an unsafe tag before touching the bucket", async () => {
    const { bucket, calls } = fakeBucket(new Map());
    await assert.rejects(publishVideos({ bucket, tag: "Videos/#1" }, local), /must be lowercase/);
    assert.deepEqual(calls, []);
  });

  it("passes an upload failure on", async () => {
    const { bucket } = fakeBucket(new Map(), { putFails: true });
    await assert.rejects(publishVideos({ bucket, tag: TAG }, local), /upload failed/);
  });

  it("fails when the bucket still lacks a file after uploading", async () => {
    const { bucket } = fakeBucket(new Map(), { putIsLost: true });
    await assert.rejects(publishVideos({ bucket, tag: TAG }, local), /still does not serve a\.mp4, b\.mp4/);
  });

  it("looks up only this batch's files, a few at a time", async () => {
    const many = Array.from({ length: 24 }, (_, index) => ({
      name: `v${index}.mp4`,
      digest: `sha256:${index}`,
      filePath: `/v/v${index}.mp4`,
    }));
    const objects = new Map<string, string | null>([
      ...many.map((video): [string, string] => [`${TAG}/${video.name}`, video.digest]),
      [`${TAG}/unrelated.mp4`, "sha256:x"],
    ]);
    const heads: string[] = [];
    const active = { now: 0, peak: 0 };
    const bucket: VideoBucket = {
      listKeys: async (prefix) => [...objects.keys()].filter((key) => key.startsWith(prefix)),
      digestOf: async (key) => {
        heads.push(key);
        active.now += 1;
        active.peak = Math.max(active.peak, active.now);
        await new Promise((resolve) => setTimeout(resolve, 1));
        active.now -= 1;
        return objects.get(key) ?? null;
      },
      putNew: async () => {
        throw new Error("nothing should be uploaded");
      },
    };
    await publishVideos({ bucket, tag: TAG }, many);
    assert.ok(active.peak <= 8, `peak ${active.peak}`);
    assert.equal(HEAD_BATCH_SIZE, 8);
    assert.ok(!heads.includes(`${TAG}/unrelated.mp4`));
  });

  it("uploads nothing when the listing cannot be read", async () => {
    const { bucket, calls } = fakeBucket(new Map());
    const broken: VideoBucket = {
      ...bucket,
      listKeys: async () => {
        throw new Error("list-objects-v2 entry has no Key");
      },
    };
    await assert.rejects(publishVideos({ bucket: broken, tag: TAG }, local), /no Key/);
    assert.deepEqual(puts(calls), []);
  });

  it("rechecks files that already matched, not only the new uploads", async () => {
    const objects = new Map<string, string | null>([[`${TAG}/a.mp4`, "sha256:aa"]]);
    const { bucket } = fakeBucket(objects);
    const heads = new Map<string, number>();
    const changing: VideoBucket = {
      ...bucket,
      digestOf: async (key) => {
        heads.set(key, (heads.get(key) ?? 0) + 1);
        return key === `${TAG}/a.mp4` && heads.get(key) === 2 ? "sha256:changed" : bucket.digestOf(key);
      },
    };
    await assert.rejects(publishVideos({ bucket: changing, tag: TAG }, local), /still does not serve a\.mp4$/);
  });

  it("does nothing more when everything is already served", async () => {
    const objects = new Map<string, string | null>(local.map((video) => [`${TAG}/${video.name}`, video.digest]));
    const { bucket, calls } = fakeBucket(objects);
    await publishVideos({ bucket, tag: TAG }, local);
    assert.deepEqual(puts(calls), []);
  });
});

describe("publishVideos conflict advice", () => {
  it("names the edition's tag setting and the courses to remake", async () => {
    const { bucket } = fakeBucket(new Map([["t/en-a.mp4", `sha256:${"1".repeat(64)}`]]));
    const local = [{ name: "en-a.mp4", digest: `sha256:${"2".repeat(64)}`, filePath: "/x" }];
    await assert.rejects(
      publishVideos({ bucket, tag: "t", tagSetting: "ENGLISH_VIDEO_TAG" }, local),
      /new ENGLISH_VIDEO_TAG .*yarn video:subtitles en-a`/,
    );
  });
});
