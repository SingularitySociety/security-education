export type FrameBox = { contentBottomPx: number; frameHeightPx: number; paddingBottomPx: number };

/** How far the scene's last element reaches past the frame's bottom padding; zero or less means it fits. */
export const frameOverflowPx = ({ contentBottomPx, frameHeightPx, paddingBottomPx }: FrameBox): number =>
  contentBottomPx - (frameHeightPx - paddingBottomPx);

/** The next step down a ladder of tighter layouts: one step while the scene overflows, until the ladder runs out. */
export const nextFitStep = (step: number, lastStep: number, overflowPx: number): number =>
  overflowPx > 0 && step < lastStep ? step + 1 : step;
