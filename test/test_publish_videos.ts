import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { publishVideos, type GhRunner } from "../packages/video/src/publishVideos.ts";
import type { PublishedAsset } from "../packages/video/src/releasePlan.ts";

const REPOSITORY = "owner/name";
const TAG = "videos-test";

const local = [
  { name: "a.mp4", digest: "sha256:aa", filePath: "/v/a.mp4" },
  { name: "b.mp4", digest: "sha256:bb", filePath: "/v/b.mp4" },
];

type FakeRelease = { exists: boolean; isDraft: boolean; assets: PublishedAsset[]; uploadFails?: boolean };

const served = (name: string, digest: string): PublishedAsset => ({ name, digest, state: "uploaded" });

const uploadInto = (release: FakeRelease, args: readonly string[]): void => {
  if (release.uploadFails) throw new Error("upload failed");
  const uploaded = local.filter((video) => args.includes(video.filePath));
  release.assets.push(...uploaded.map((video) => served(video.name, video.digest)));
};

const answer = (release: FakeRelease, args: readonly string[]): string => {
  const [command, action] = args;
  if (command !== "release") throw new Error(`unexpected gh ${command}`);
  if (action === "list") return JSON.stringify(release.exists ? [{ tagName: TAG }] : []);
  if (action === "view") return JSON.stringify({ isDraft: release.isDraft, assets: release.assets });
  if (action === "create") release.exists = true;
  if (action === "delete-asset") release.assets = release.assets.filter((asset) => asset.name !== args[3]);
  if (action === "upload") uploadInto(release, args);
  return "";
};

/** A stand-in for `gh` that keeps a release in memory and records every call. */
const fakeGh = (release: FakeRelease) => {
  const calls: string[][] = [];
  const gh: GhRunner = async (args) => {
    calls.push(args);
    return answer(release, args);
  };
  return { gh, calls };
};

const publish = (gh: GhRunner) => publishVideos({ gh, repository: REPOSITORY, tag: TAG }, local);

const actions = (calls: readonly string[][]): string[] => calls.map((args) => args[1] ?? "");

describe("publishVideos", () => {
  it("creates a missing release, uploads every video and checks the result", async () => {
    const { gh, calls } = fakeGh({ exists: false, isDraft: false, assets: [] });
    await publish(gh);
    assert.deepEqual(actions(calls), ["list", "create", "view", "upload", "view"]);
    assert.deepEqual(calls[3], ["release", "upload", TAG, "/v/a.mp4", "/v/b.mp4", "--repo", REPOSITORY]);
  });

  it("pins every call to the player's repository and never clobbers", async () => {
    const { gh, calls } = fakeGh({ exists: false, isDraft: false, assets: [] });
    await publish(gh);
    calls.forEach((args) => {
      assert.deepEqual(args.slice(-2), ["--repo", REPOSITORY]);
      assert.ok(!args.includes("--clobber"));
    });
  });

  it("refuses a draft release before uploading", async () => {
    const { gh, calls } = fakeGh({ exists: true, isDraft: true, assets: [] });
    await assert.rejects(publish(gh), /draft/);
    assert.ok(!actions(calls).includes("upload"));
  });

  it("stops without uploading when a served asset has other content", async () => {
    const { gh, calls } = fakeGh({ exists: true, isDraft: false, assets: [served("a.mp4", "sha256:other")] });
    await assert.rejects(publish(gh), /already serves different a\.mp4/);
    assert.ok(!actions(calls).includes("upload"));
  });

  it("deletes an unfinished asset and uploads it again", async () => {
    const starter = { name: "a.mp4", digest: null, state: "starter" };
    const { gh, calls } = fakeGh({ exists: true, isDraft: false, assets: [starter, served("b.mp4", "sha256:bb")] });
    await publish(gh);
    assert.deepEqual(actions(calls), ["list", "view", "delete-asset", "upload", "view"]);
    assert.deepEqual(calls[2], ["release", "delete-asset", TAG, "a.mp4", "--yes", "--repo", REPOSITORY]);
  });

  it("does nothing but check when the release already serves every video", async () => {
    const assets = local.map((video) => served(video.name, video.digest));
    const { gh, calls } = fakeGh({ exists: true, isDraft: false, assets });
    await publish(gh);
    assert.deepEqual(actions(calls), ["list", "view", "view"]);
  });

  it("passes a failed upload on", async () => {
    const { gh } = fakeGh({ exists: true, isDraft: false, assets: [], uploadFails: true });
    await assert.rejects(publish(gh), /upload failed/);
  });

  it("fails when the release still lacks a video after uploading", async () => {
    const { gh } = fakeGh({ exists: true, isDraft: false, assets: [] });
    const dropB: GhRunner = async (args, timeoutMs) =>
      gh(args[1] === "upload" ? args.filter((arg) => arg !== "/v/b.mp4") : args, timeoutMs);
    await assert.rejects(publish(dropB), /still does not serve b\.mp4/);
  });
});
