import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { revealFrame, urlRowRevealFrame } from "../packages/video/src/reveal.ts";

const ROW_COUNTS = [1, 2, 3, 4];
const NARRATION_FRAMES = [0, 1, 90, 1234, 30 * 60];

const cases = ROW_COUNTS.flatMap((rowCount) =>
  NARRATION_FRAMES.flatMap((narrationFrames) =>
    Array.from({ length: rowCount }, (_, index) => ({ rowCount, narrationFrames, index })),
  ),
);

describe("urlRowRevealFrame", () => {
  it("shows every English address from the first frame", () => {
    cases.forEach(({ rowCount, narrationFrames, index }) =>
      assert.equal(urlRowRevealFrame("en", index, rowCount, narrationFrames), 0),
    );
  });

  it("keeps the Japanese timing: the heading first, then each address in turn", () => {
    cases.forEach(({ rowCount, narrationFrames, index }) =>
      assert.equal(
        urlRowRevealFrame("ja", index, rowCount, narrationFrames),
        revealFrame(index + 1, rowCount + 1, narrationFrames),
      ),
    );
  });

  it("reveals later Japanese addresses no earlier than earlier ones", () => {
    cases
      .filter(({ index }) => index > 0)
      .forEach(({ rowCount, narrationFrames, index }) =>
        assert.ok(
          urlRowRevealFrame("ja", index, rowCount, narrationFrames) >=
            urlRowRevealFrame("ja", index - 1, rowCount, narrationFrames),
        ),
      );
  });
});
