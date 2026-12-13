import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { assertNoNodeDebug } from "../packages/video/src/nodeDebug.ts";

describe("assertNoNodeDebug", () => {
  it("lets a run without Node debug output through", () => {
    assert.doesNotThrow(() => assertNoNodeDebug(undefined));
    assert.doesNotThrow(() => assertNoNodeDebug(""));
    assert.doesNotThrow(() => assertNoNodeDebug("  "));
  });

  it("stops any NODE_DEBUG, since child_process or * would print the keys", () => {
    ["child_process", "*", "net,child_process", "http"].forEach((value) =>
      assert.throws(() => assertNoNodeDebug(value), /Unset NODE_DEBUG/, value),
    );
  });
});
