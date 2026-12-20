import { createContext, useContext, useLayoutEffect, useState } from "react";
import { continueRender, delayRender } from "remotion";
import { nextFitStep, renderHold, settledWithin } from "../fitToFrame.ts";

/** Measures how far the current scene overflows its frame, in layout pixels that ignore entrance transforms. */
export type MeasureOverflow = () => number | undefined;

export const SceneFitContext = createContext<MeasureOverflow | undefined>(undefined);

// Well under Remotion's render timeout; past it the slide is measured with whatever fonts have loaded.
const FONT_WAIT_LIMIT_MS = 4000;

const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));
const nextPaint = (): Promise<void> =>
  new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));

/** Resolves once fonts have loaded (or the wait limit passed) and the page has painted. */
export const afterLayout = async (): Promise<void> => {
  await settledWithin(document.fonts.ready, FONT_WAIT_LIMIT_MS, wait);
  await nextPaint();
};

/** Steps down to tighter layouts, from 0 up to `lastStep`, until the scene fits; the frame waits until it settles. */
export const useFitStep = (lastStep: number): number => {
  const measureOverflow = useContext(SceneFitContext);
  const [step, setStep] = useState(0);
  const [hold] = useState(() => renderHold(() => delayRender("Fitting the slide to the frame"), continueRender));
  useLayoutEffect(() => {
    hold.hold();
    return hold.release;
  }, [hold]);
  useLayoutEffect(() => {
    if (!hold.isHeld()) return undefined;
    const run = { cancelled: false };
    const measure = async (): Promise<void> => {
      await afterLayout();
      if (run.cancelled) return;
      const next = nextFitStep(step, lastStep, measureOverflow?.() ?? 0);
      if (next === step) hold.release();
      else setStep(next);
    };
    void measure();
    return () => {
      run.cancelled = true;
    };
  }, [step, lastStep, measureOverflow, hold]);
  return step;
};
