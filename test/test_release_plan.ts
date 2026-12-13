import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { planRelease, unmatchedFiles, type PublishedAsset } from "../packages/video/src/releasePlan.ts";

const local = [
  { name: "a.mp4", digest: "sha256:aa", filePath: "/v/a.mp4" },
  { name: "b.mp4", digest: "sha256:bb", filePath: "/v/b.mp4" },
  { name: "c.mp4", digest: "sha256:cc", filePath: "/v/c.mp4" },
];

const served = (name: string, digest: string): PublishedAsset => ({ name, digest, state: "uploaded" });

describe("planRelease", () => {
  it("uploads everything to an empty release", () => {
    assert.deepEqual(planRelease(local, []), {
      toUpload: ["a.mp4", "b.mp4", "c.mp4"],
      unfinished: [],
      conflicts: [],
    });
  });

  it("uploads only what a half-finished publish left out", () => {
    assert.deepEqual(planRelease(local, [served("a.mp4", "sha256:aa")]), {
      toUpload: ["b.mp4", "c.mp4"],
      unfinished: [],
      conflicts: [],
    });
  });

  it("never replaces a served asset with other content, even of the same size", () => {
    const published = [served("a.mp4", "sha256:aa"), served("b.mp4", "sha256:other")];
    assert.deepEqual(planRelease(local, published), { toUpload: ["c.mp4"], unfinished: [], conflicts: ["b.mp4"] });
  });

  it("treats an asset without a digest as unverifiable, so it is a conflict", () => {
    const published = [{ name: "a.mp4", digest: null, state: "uploaded" }];
    assert.deepEqual(planRelease(local, published).conflicts, ["a.mp4"]);
  });

  it("re-uploads an asset an interrupted upload left unfinished", () => {
    const published = [{ name: "b.mp4", digest: null, state: "starter" }, served("a.mp4", "sha256:aa")];
    assert.deepEqual(planRelease(local, published), {
      toUpload: ["c.mp4", "b.mp4"],
      unfinished: ["b.mp4"],
      conflicts: [],
    });
  });

  it("ignores release assets that are not local videos", () => {
    const published = [...local.map((video) => served(video.name, video.digest)), served("old.mp4", "sha256:00")];
    assert.deepEqual(planRelease(local, published), { toUpload: [], unfinished: [], conflicts: [] });
  });
});

describe("unmatchedFiles", () => {
  it("is empty once every local file is served with its content", () => {
    assert.deepEqual(
      unmatchedFiles(
        local,
        local.map((video) => served(video.name, video.digest)),
      ),
      [],
    );
  });

  it("lists missing, unfinished and different files", () => {
    const published = [served("a.mp4", "sha256:zz"), { name: "b.mp4", digest: "sha256:bb", state: "starter" }];
    assert.deepEqual(unmatchedFiles(local, published), ["a.mp4", "b.mp4", "c.mp4"]);
  });
});
