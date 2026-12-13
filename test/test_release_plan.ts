import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { planRelease, unmatchedFiles } from "../packages/video/src/releasePlan.ts";

const local = [
  { name: "a.mp4", size: 10 },
  { name: "b.mp4", size: 20 },
  { name: "c.mp4", size: 30 },
];

describe("planRelease", () => {
  it("uploads everything to an empty release", () => {
    assert.deepEqual(planRelease(local, []), { toUpload: ["a.mp4", "b.mp4", "c.mp4"], conflicts: [] });
  });

  it("uploads only what a half-finished publish left out", () => {
    assert.deepEqual(planRelease(local, [{ name: "a.mp4", size: 10 }]), {
      toUpload: ["b.mp4", "c.mp4"],
      conflicts: [],
    });
  });

  it("never overwrites a published file whose size differs", () => {
    const published = [
      { name: "a.mp4", size: 10 },
      { name: "b.mp4", size: 21 },
    ];
    assert.deepEqual(planRelease(local, published), { toUpload: ["c.mp4"], conflicts: ["b.mp4"] });
  });

  it("ignores release files that are not local videos", () => {
    const published = [...local, { name: "old-course.mp4", size: 5 }];
    assert.deepEqual(planRelease(local, published), { toUpload: [], conflicts: [] });
  });

  it("has nothing to do with no local files", () => {
    assert.deepEqual(planRelease([], [{ name: "a.mp4", size: 10 }]), { toUpload: [], conflicts: [] });
  });
});

describe("unmatchedFiles", () => {
  it("is empty once every local file is published at its size", () => {
    assert.deepEqual(unmatchedFiles(local, local), []);
  });

  it("lists missing files and size mismatches", () => {
    assert.deepEqual(unmatchedFiles(local, [{ name: "a.mp4", size: 11 }]), ["b.mp4", "c.mp4", "a.mp4"]);
  });
});
