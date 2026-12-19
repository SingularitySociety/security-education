import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { frameOverflowPx, nextFitStep, renderHold, settledWithin } from "../packages/video/src/fitToFrame.ts";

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

  it("settles on the first step that fits and never measures more than once per step", () => {
    const LADDER_LENGTHS = [0, 1, 2, 3];
    LADDER_LENGTHS.forEach((lastStep) => {
      Array.from({ length: 2 ** (lastStep + 1) }, (_, mask) => mask).forEach((mask) => {
        const overflowAtStep = (step: number): number => ((mask >> step) & 1 ? 50 : -50);
        const run = (step: number, measurements: number): { step: number; measurements: number } => {
          const next = nextFitStep(step, lastStep, overflowAtStep(step));
          return next === step ? { step, measurements: measurements + 1 } : run(next, measurements + 1);
        };
        const settled = run(0, 0);
        const firstFitting = Array.from({ length: lastStep + 1 }, (_, step) => step).find(
          (step) => overflowAtStep(step) <= 0,
        );
        assert.equal(settled.step, firstFitting ?? lastStep, `lastStep ${lastStep}, mask ${mask}`);
        assert.equal(settled.measurements, settled.step + 1);
      });
    });
  });
});

const recordingHold = () => {
  const acquired: number[] = [];
  const released: number[] = [];
  const hold = renderHold(
    () => {
      acquired.push(acquired.length + 1);
      return acquired.length;
    },
    (handle) => released.push(handle),
  );
  return { hold, acquired, released };
};

describe("renderHold", () => {
  it("releases each held handle exactly once", () => {
    const { hold, acquired, released } = recordingHold();
    hold.hold();
    assert.equal(hold.isHeld(), true);
    hold.release();
    hold.release();
    assert.deepEqual(acquired, [1]);
    assert.deepEqual(released, [1]);
    assert.equal(hold.isHeld(), false);
  });

  it("keeps the first handle when held twice", () => {
    const { hold, acquired } = recordingHold();
    hold.hold();
    hold.hold();
    assert.deepEqual(acquired, [1]);
  });

  it("does nothing when released with nothing held", () => {
    const { hold, released } = recordingHold();
    hold.release();
    assert.deepEqual(released, []);
  });

  it("balances a mount, cleanup and remount (as React's strict mode replays effects), then settling", () => {
    const { hold, acquired, released } = recordingHold();
    hold.hold();
    hold.release();
    hold.hold();
    hold.release();
    assert.deepEqual(acquired, [1, 2]);
    assert.deepEqual(released, [1, 2]);
  });

  it("releases on unmount before the scene settled, and not again afterwards", () => {
    const { hold, released } = recordingHold();
    hold.hold();
    hold.release();
    hold.release();
    assert.deepEqual(released, [1]);
  });
});

describe("settledWithin", () => {
  const instant = (): Promise<void> => Promise.resolve();
  const never = (): Promise<void> => new Promise(() => undefined);

  it("resolves when the limit passes even if the promise never settles", async () => {
    await settledWithin(new Promise(() => undefined), 1, instant);
  });

  it("resolves when the promise settles before the limit, or rejects", async () => {
    await settledWithin(Promise.resolve("fonts"), 1, never);
    await settledWithin(Promise.reject(new Error("fonts failed")), 1, never);
  });

  it("passes the limit to the wait", async () => {
    const asked: number[] = [];
    await settledWithin(new Promise(() => undefined), 4000, async (ms) => {
      asked.push(ms);
    });
    assert.deepEqual(asked, [4000]);
  });
});
