import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { planPublish, unmatchedFiles, type ServedVideo } from "../packages/video/src/publishPlan.ts";

const local = [
  { name: "a.mp4", digest: "sha256:aa", filePath: "/v/a.mp4" },
  { name: "b.mp4", digest: "sha256:bb", filePath: "/v/b.mp4" },
  { name: "c.mp4", digest: "sha256:cc", filePath: "/v/c.mp4" },
];

const served = (name: string, digest: string | null): ServedVideo => ({ name, digest });

const allServed = (): ServedVideo[] => local.map((video) => served(video.name, video.digest));

describe("planPublish", () => {
  it("uploads everything to an empty bucket", () => {
    assert.deepEqual(planPublish(local, []), { toUpload: ["a.mp4", "b.mp4", "c.mp4"], conflicts: [] });
  });

  it("skips files already served with the same content", () => {
    assert.deepEqual(planPublish(local, [served("a.mp4", "sha256:aa")]), {
      toUpload: ["b.mp4", "c.mp4"],
      conflicts: [],
    });
  });

  it("reports served files with other content instead of replacing them", () => {
    const published = [served("a.mp4", "sha256:aa"), served("b.mp4", "sha256:zz")];
    assert.deepEqual(planPublish(local, published), { toUpload: ["c.mp4"], conflicts: ["b.mp4"] });
  });

  it("treats a served file without a checksum as different, since its content cannot be compared", () => {
    assert.deepEqual(planPublish(local, [served("a.mp4", null)]).conflicts, ["a.mp4"]);
  });

  it("ignores served files that are not local videos", () => {
    assert.deepEqual(planPublish(local, [...allServed(), served("old.mp4", "sha256:00")]), {
      toUpload: [],
      conflicts: [],
    });
  });

  it("has nothing to do with no local files", () => {
    assert.deepEqual(planPublish([], allServed()), { toUpload: [], conflicts: [] });
  });
});

describe("unmatchedFiles", () => {
  it("is empty once every local file is served with its content", () => {
    assert.deepEqual(unmatchedFiles(local, allServed()), []);
  });

  it("lists missing, different and checksum-less files", () => {
    const published = [served("a.mp4", "sha256:zz"), served("b.mp4", null)];
    assert.deepEqual(unmatchedFiles(local, published), ["a.mp4", "b.mp4", "c.mp4"]);
  });
});
