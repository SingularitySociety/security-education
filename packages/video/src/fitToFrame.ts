export type FrameBox = { contentBottomPx: number; frameHeightPx: number; paddingBottomPx: number };

/** How far the scene's last element reaches past the frame's bottom padding; zero or less means it fits. */
export const frameOverflowPx = ({ contentBottomPx, frameHeightPx, paddingBottomPx }: FrameBox): number =>
  contentBottomPx - (frameHeightPx - paddingBottomPx);

/** The next step down a ladder of tighter layouts: one step while the scene overflows, until the ladder runs out. */
export const nextFitStep = (step: number, lastStep: number, overflowPx: number): number =>
  overflowPx > 0 && step < lastStep ? step + 1 : step;

export type RenderHold = { hold: () => void; release: () => void; isHeld: () => boolean };

/** Owns at most one render handle: holding twice keeps the first, and releasing twice, or with nothing held, does nothing. */
export const renderHold = (acquire: () => number, continueWith: (handle: number) => void): RenderHold => {
  const state: { handle: number | undefined } = { handle: undefined };
  return {
    hold: () => {
      state.handle ??= acquire();
    },
    release: () => {
      const { handle } = state;
      if (handle === undefined) return;
      state.handle = undefined;
      continueWith(handle);
    },
    isHeld: () => state.handle !== undefined,
  };
};

/** Resolves when the promise settles or the limit passes, whichever is first, so a promise that never settles cannot hold the slide's fitting forever. */
export const settledWithin = async (
  promise: Promise<unknown>,
  limit_ms: number,
  wait: (ms: number) => Promise<void>,
): Promise<void> => {
  await Promise.race([
    promise.then(
      () => undefined,
      () => undefined,
    ),
    wait(limit_ms),
  ]);
};
