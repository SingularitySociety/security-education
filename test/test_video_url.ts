import { describe, it } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import {
  courses,
  subtitleFileName,
  VIDEO_RELEASE_TAG,
  VIDEO_RELEASE_URL,
  videoFileName,
  videoUrl,
} from "../packages/course/src/index.ts";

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
    assert.ok(releaseUrl.pathname.endsWith(`/releases/download/${VIDEO_RELEASE_TAG}/`));
  });
});

describe("videoUrl for one course", () => {
  it("is the full release download address in this repository", () => {
    assert.equal(
      videoUrl("passwords"),
      `https://github.com/SingularitySociety/security-education/releases/download/${VIDEO_RELEASE_TAG}/passwords.mp4`,
    );
  });
});

describe("subtitleFileName", () => {
  it("keeps each batch's subtitles in the folder of its release tag", () => {
    assert.equal(subtitleFileName("passwords", "vtt"), `subtitles/${VIDEO_RELEASE_TAG}/passwords.vtt`);
    assert.equal(subtitleFileName("passwords", "srt"), `subtitles/${VIDEO_RELEASE_TAG}/passwords.srt`);
  });
});
