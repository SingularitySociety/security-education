import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { awsEnv, parseListing, r2Bucket, type CommandRunner, type R2Config } from "../packages/video/src/r2Bucket.ts";
import { safeErrorLine } from "../packages/video/src/redact.ts";
import { publishVideos } from "../packages/video/src/publishVideos.ts";

const config: R2Config = {
  accountId: "acct0123",
  bucket: "videos-bucket",
  accessKeyId: "AKID-SENTINEL",
  secretAccessKey: "SECRET-SENTINEL",
};

const hex = createHash("sha256").update("body").digest("hex");
const base64 = createHash("sha256").update("body").digest("base64");
const video = { name: "a.mp4", digest: `sha256:${hex}`, filePath: "/v/a.mp4" };

type Call = { command: string; args: string[]; env: Record<string, string | undefined> };

const recordingRunner = (reply: (args: string[]) => string) => {
  const calls: Call[] = [];
  const run: CommandRunner = async (command, args, { env }) => {
    calls.push({ command, args, env });
    return reply(args);
  };
  return { run, calls };
};

const failingRunner: CommandRunner = async () => {
  const error = Object.assign(new Error("Command failed: aws s3api ... SECRET-SENTINEL"), {
    code: 254,
    stderr: "\nAn error occurred (PreconditionFailed) for AKID-SENTINEL / SECRET-SENTINEL\nmore",
  });
  throw error;
};

const flagValue = (args: readonly string[], flag: string): string | undefined => args[args.indexOf(flag) + 1];

describe("r2Bucket putNew", () => {
  it("asks R2 to store only when the key is free, check the body and serve it as a cacheable video", async () => {
    const { run, calls } = recordingRunner(() => "{}");
    await r2Bucket(config, run).putNew("t/a.mp4", video);
    const [call] = calls;
    assert.ok(call);
    assert.equal(call.command, "aws");
    assert.deepEqual(call.args.slice(0, 2), ["s3api", "put-object"]);
    assert.equal(flagValue(call.args, "--if-none-match"), "*");
    assert.equal(flagValue(call.args, "--checksum-sha256"), base64);
    assert.equal(flagValue(call.args, "--content-type"), "video/mp4");
    assert.equal(flagValue(call.args, "--cache-control"), "public, max-age=31536000, immutable");
    assert.equal(flagValue(call.args, "--key"), "t/a.mp4");
    assert.equal(flagValue(call.args, "--body"), "/v/a.mp4");
    assert.equal(flagValue(call.args, "--bucket"), "videos-bucket");
    assert.equal(flagValue(call.args, "--endpoint-url"), "https://acct0123.r2.cloudflarestorage.com");
  });

  it("gives the child only an allowlisted environment, so inherited AWS sessions and profiles never reach R2", () => {
    const parent = {
      PATH: "/bin",
      HOME: "/home/me",
      AWS_SESSION_TOKEN: "TOKEN-SENTINEL",
      AWS_SECURITY_TOKEN: "TOKEN-SENTINEL",
      AWS_CREDENTIAL_EXPIRATION: "2099-01-01",
      AWS_PROFILE: "work",
      AWS_ENDPOINT_URL: "https://elsewhere.example",
      UNRELATED_SECRET: "x",
    };
    assert.deepEqual(awsEnv(config, parent), {
      PATH: "/bin",
      HOME: "/home/me",
      AWS_ACCESS_KEY_ID: "AKID-SENTINEL",
      AWS_SECRET_ACCESS_KEY: "SECRET-SENTINEL",
      AWS_DEFAULT_REGION: "auto",
      AWS_CONFIG_FILE: "/dev/null",
      AWS_SHARED_CREDENTIALS_FILE: "/dev/null",
    });
  });

  it("passes the keys only through the environment", async () => {
    const { run, calls } = recordingRunner(() => "{}");
    await r2Bucket(config, run).putNew("t/a.mp4", video);
    const [call] = calls;
    assert.ok(call);
    assert.equal(call.env.AWS_ACCESS_KEY_ID, "AKID-SENTINEL");
    assert.equal(call.env.AWS_SECRET_ACCESS_KEY, "SECRET-SENTINEL");
    assert.ok(!call.args.some((arg) => arg.includes("SENTINEL")));
  });
});

describe("r2Bucket digestOf and listKeys", () => {
  it("reads the stored SHA-256 with checksum mode on", async () => {
    const { run, calls } = recordingRunner(() => JSON.stringify({ ChecksumSHA256: base64 }));
    assert.equal(await r2Bucket(config, run).digestOf("t/a.mp4"), `sha256:${hex}`);
    assert.equal(flagValue(calls[0]?.args ?? [], "--checksum-mode"), "ENABLED");
  });

  it("reports an object stored without a checksum as having none", async () => {
    const { run } = recordingRunner(() => "{}");
    assert.equal(await r2Bucket(config, run).digestOf("t/a.mp4"), null);
  });

  it("lists keys under the prefix, and an empty answer as no keys", async () => {
    const listing = recordingRunner(() =>
      JSON.stringify({ Contents: [{ Key: "t/a.mp4" }, { Key: "t/b.mp4" }], Prefix: "t/" }),
    );
    assert.deepEqual(await r2Bucket(config, listing.run).listKeys("t/"), ["t/a.mp4", "t/b.mp4"]);
    assert.equal(flagValue(listing.calls[0]?.args ?? [], "--prefix"), "t/");
    const empty = recordingRunner(() => JSON.stringify({ RequestCharged: null, Prefix: "t/" }));
    assert.deepEqual(await r2Bucket(config, empty.run).listKeys("t/"), []);
  });
});

describe("r2Bucket failures", () => {
  it("name the operation and keep secrets and the raw child error out of the message", async () => {
    const error = await r2Bucket(config, failingRunner)
      .putNew("t/a.mp4", video)
      .then(
        () => undefined,
        (caught: unknown) => caught,
      );
    assert.ok(error instanceof Error);
    assert.match(
      error.message,
      /put-object --key t\/a\.mp4 on bucket videos-bucket failed \(exit 254: .*PreconditionFailed/,
    );
    assert.ok(!error.message.includes("SENTINEL"));
    assert.equal(error.cause, undefined);
  });

  it("refuse output that is not a JSON object", async () => {
    await assert.rejects(
      r2Bucket(config, recordingRunner(() => "[]").run).listKeys("t/"),
      /failed \(output is not a JSON object/,
    );
    await assert.rejects(r2Bucket(config, recordingRunner(() => "not json").run).listKeys("t/"), /list-objects-v2/);
  });
});

describe("parseListing", () => {
  it("accepts the shapes the aws CLI prints for a complete listing", () => {
    assert.deepEqual(parseListing({ RequestCharged: null, Prefix: "t/" }, "t/"), []);
    assert.deepEqual(parseListing({ Contents: [], Prefix: "t/" }, "t/"), []);
    assert.deepEqual(parseListing({ Contents: [{ Key: "t/a.mp4" }], Prefix: "t/" }, "t/"), ["t/a.mp4"]);
    const entry = { Key: "t/a.mp4", ETag: '"x"', Size: 1, StorageClass: "STANDARD", LastModified: "2026-12-14" };
    assert.deepEqual(parseListing({ Contents: [entry], RequestCharged: null, Prefix: "t/" }, "t/"), ["t/a.mp4"]);
  });

  // Deliberately strict: any field the CLI does not print for a complete listing is refused, even ones that would
  // be harmless, because a partial listing would let a publish upload some files before it sees a conflict.
  it("refuses any field a complete listing does not have", () => {
    [
      { IsTruncated: false },
      { IsTruncated: true, Contents: [] },
      { KeyCount: 0 },
      { NextToken: "more" },
      { NextContinuationToken: "more", Contents: [] },
      { CommonPrefixes: [] },
    ].forEach((listed) => assert.throws(() => parseListing(listed, "t/"), /unexpected fields/, JSON.stringify(listed)));
  });

  it("refuses a listing of another prefix, or entries that are not keys under it", () => {
    [{}, { RequestCharged: null }, { Contents: [{ Key: "t/a.mp4" }] }, { Prefix: "other/" }].forEach((listed) =>
      assert.throws(() => parseListing(listed, "t/"), /instead of t\//, JSON.stringify(listed)),
    );
    [
      { Contents: null, Prefix: "t/" },
      { Contents: "x", Prefix: "t/" },
    ].forEach((listed) => assert.throws(() => parseListing(listed, "t/"), /not a list/, JSON.stringify(listed)));
    [[{ Key: null }], [null], [{ Key: "other/a.mp4" }], [{}]].forEach((contents) =>
      assert.throws(
        () => parseListing({ Contents: contents, Prefix: "t/" }, "t/"),
        /not a key under t\//,
        JSON.stringify(contents),
      ),
    );
  });
});

describe("r2Bucket with a broken listing", () => {
  it("uploads nothing when the CLI prints nothing, or a listing without its prefix", async () => {
    for (const listing of ["", "{}", JSON.stringify({ RequestCharged: null })]) {
      const puts: string[] = [];
      const run: CommandRunner = async (_command, args) => {
        if (args[1] === "put-object") puts.push(args.join(" "));
        return args[1] === "list-objects-v2" ? listing : "{}";
      };
      await assert.rejects(publishVideos({ bucket: r2Bucket(config, run), tag: "t" }, [video]), /instead of t\//);
      assert.deepEqual(puts, [], listing);
    }
  });

  it("uploads nothing when the listing is incomplete", async () => {
    const puts: string[] = [];
    const run: CommandRunner = async (_command, args) => {
      if (args[1] === "put-object") puts.push(args.join(" "));
      return args[1] === "list-objects-v2" ? JSON.stringify({ NextToken: "more", Prefix: "t/" }) : "{}";
    };
    await assert.rejects(
      publishVideos({ bucket: r2Bucket(config, run), tag: "t" }, [video]),
      /unexpected fields: NextToken/,
    );
    assert.deepEqual(puts, []);
  });
});

describe("safeErrorLine", () => {
  it("keeps the first non-empty line with every secret replaced", () => {
    assert.equal(safeErrorLine("\n  denied for K and S  \nnext", ["K", "S"]), "denied for *** and ***");
  });

  it("ignores empty secrets and empty text", () => {
    assert.equal(safeErrorLine("plain", [""]), "plain");
    assert.equal(safeErrorLine("", ["K"]), "");
  });
});
