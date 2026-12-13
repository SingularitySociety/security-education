import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { checksumFromDigest, digestFromChecksum } from "../packages/video/src/bucketChecksum.ts";

const body = Buffer.from("video bytes");
const hex = createHash("sha256").update(body).digest("hex");
const base64 = createHash("sha256").update(body).digest("base64");

describe("bucket checksums", () => {
  it("turn the store's base64 SHA-256 into the sha256:<hex> digest the publish compares", () => {
    assert.equal(digestFromChecksum(base64), `sha256:${hex}`);
  });

  it("turn a digest into the base64 SHA-256 an upload is checked against", () => {
    assert.equal(checksumFromDigest(`sha256:${hex}`), base64);
  });

  it("round-trip", () => {
    assert.equal(digestFromChecksum(checksumFromDigest(`sha256:${hex}`)), `sha256:${hex}`);
  });

  it("read a missing or malformed checksum as none", () => {
    [undefined, "", "abc", "not base64!", Buffer.alloc(20).toString("base64"), `${base64}!`, ` ${base64}`].forEach(
      (checksum) => assert.equal(digestFromChecksum(checksum), null, String(checksum)),
    );
  });

  it("refuse a digest that is not sha256:<64 hex>", () => {
    ["", hex, "sha256:", `sha256:${hex.toUpperCase()}`, `md5:${hex}`, `sha256:${hex}0`].forEach((digest) =>
      assert.throws(() => checksumFromDigest(digest), /Not a sha256/, digest),
    );
  });
});
