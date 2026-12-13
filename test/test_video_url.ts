import { describe, it } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { courses, VIDEO_RELEASE_URL, videoFileName, videoUrl } from "../packages/course/src/index.ts";

describe("videoUrl", () => {
  it("asks the release for the file name that rendering writes and the upload keeps", () => {
    courses.forEach((course) => {
      assert.equal(videoUrl(course.id), `${VIDEO_RELEASE_URL}${path.basename(videoFileName(course.id))}`);
    });
  });

  it("gives every course its own address", () => {
    const urls = new Set(courses.map((course) => videoUrl(course.id)));
    assert.equal(urls.size, courses.length);
  });

  it("points at a release download over https", () => {
    const releaseUrl = new URL(VIDEO_RELEASE_URL);
    assert.equal(releaseUrl.protocol, "https:");
    assert.match(releaseUrl.pathname, /\/releases\/download\/videos\/$/);
  });
});
