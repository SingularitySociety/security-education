import { describe, it } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import {
  isSafeReleaseTag,
  subtitleFileName,
  VIDEO_RELEASE_TAG,
  VIDEO_BASE_URL,
  videoFileName,
  videoUrl,
  videoCourses,
  videoTagFor,
} from "../packages/course/src/index.ts";

describe("videoUrl", () => {
  it("asks the bucket for the batch's tag and the file name that rendering writes and the upload keeps", () => {
    videoCourses.forEach((course) => {
      assert.equal(
        videoUrl(course.id),
        `${VIDEO_BASE_URL}${videoTagFor(course.id)}/${path.basename(videoFileName(course.id))}`,
      );
    });
  });

  it("gives every course its own address", () => {
    const urls = new Set(videoCourses.map((course) => videoUrl(course.id)));
    assert.equal(urls.size, videoCourses.length);
  });

  it("points at a site root over https", () => {
    const baseUrl = new URL(VIDEO_BASE_URL);
    assert.equal(baseUrl.protocol, "https:");
    assert.equal(baseUrl.pathname, "/");
  });
});

describe("videoUrl for one course", () => {
  it("is the full address on the video host", () => {
    assert.equal(videoUrl("passwords"), `https://security-videos.receptron.org/${VIDEO_RELEASE_TAG}/passwords.mp4`);
  });
});

describe("subtitleFileName", () => {
  it("keeps each batch's subtitles in the folder of its release tag", () => {
    assert.equal(subtitleFileName("passwords", "vtt"), `subtitles/${VIDEO_RELEASE_TAG}/passwords.vtt`);
    assert.equal(subtitleFileName("passwords", "srt"), `subtitles/${VIDEO_RELEASE_TAG}/passwords.srt`);
  });
});

describe("isSafeReleaseTag", () => {
  it("accepts the tag the site uses now", () => {
    assert.ok(isSafeReleaseTag(VIDEO_RELEASE_TAG));
  });

  it("accepts lowercase dated tags", () => {
    ["videos", "videos-2026-12-14", "v1.2_b"].forEach((tag) => assert.ok(isSafeReleaseTag(tag), tag));
  });

  it("rejects what would break the URL or share a folder on a case-insensitive disk", () => {
    ["", "videos-#142", "a?b", "a/b", "a b", "-videos", ".videos", "Videos", "動画"].forEach((tag) =>
      assert.ok(!isSafeReleaseTag(tag), tag),
    );
  });
});
