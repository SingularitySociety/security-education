import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { frameOverflowPx, nextFitStep } from "../packages/video/src/fitToFrame.ts";

const FRAME_HEIGHT_PX = 1080;
const PADDING_PX = 52;

describe("frameOverflowPx", () => {
  it("is zero when the last element ends exactly at the bottom padding", () => {
    assert.equal(
      frameOverflowPx({ contentBottomPx: 1028, frameHeightPx: FRAME_HEIGHT_PX, paddingBottomPx: PADDING_PX }),
      0,
    );
  });

  it("is negative with room to spare and positive when pushed past the padding", () => {
    assert.equal(
      frameOverflowPx({ contentBottomPx: 1000, frameHeightPx: FRAME_HEIGHT_PX, paddingBottomPx: PADDING_PX }),
      -28,
    );
    assert.equal(
      frameOverflowPx({ contentBottomPx: 1169, frameHeightPx: FRAME_HEIGHT_PX, paddingBottomPx: PADDING_PX }),
      141,
    );
  });

  it("counts content pushed past the frame edge itself, and works without padding", () => {
    assert.equal(frameOverflowPx({ contentBottomPx: 1200, frameHeightPx: FRAME_HEIGHT_PX, paddingBottomPx: 0 }), 120);
  });
});

describe("nextFitStep", () => {
  it("steps down one layout while the scene overflows", () => {
    assert.equal(nextFitStep(0, 2, 1), 1);
    assert.equal(nextFitStep(1, 2, 141), 2);
  });

  it("stays when the scene fits, even by exactly zero", () => {
    assert.equal(nextFitStep(0, 2, 0), 0);
    assert.equal(nextFitStep(1, 2, -30), 1);
  });

  it("stops at the last step even if the scene still overflows", () => {
    assert.equal(nextFitStep(2, 2, 500), 2);
    assert.equal(nextFitStep(0, 0, 10), 0);
  });

  it("treats an unmeasurable overflow (NaN) as fitting, so a failed measurement never shrinks a slide", () => {
    assert.equal(nextFitStep(0, 2, Number.NaN), 0);
  });

  it("reaches a settled step within the ladder's length for any overflow sequence", () => {
    Array.from({ length: 200 }, (_, seed) => seed).forEach((seed) => {
      const lastStep = seed % 4;
      const overflows = Array.from({ length: 6 }, (_, i) => ((seed >> i) & 1 ? 50 : -50));
      const settled = overflows.reduce((step, overflow) => nextFitStep(step, lastStep, overflow), 0);
      assert.ok(settled >= 0 && settled <= lastStep);
    });
  });
});
