import { createContext, useContext, useLayoutEffect, useState } from "react";
import { continueRender, delayRender } from "remotion";
import { nextFitStep } from "../fitToFrame.ts";

/** Measures how far the current scene overflows its frame, in layout pixels that ignore entrance transforms. */
export type MeasureOverflow = () => number | undefined;

export const SceneFitContext = createContext<MeasureOverflow | undefined>(undefined);

const afterLayout = (callback: () => void): void => {
  void document.fonts.ready.then(() => requestAnimationFrame(() => requestAnimationFrame(callback)));
};

/** Steps down to tighter layouts, from 0 up to `lastStep`, until the scene fits; the frame waits until it settles. */
export const useFitStep = (lastStep: number): number => {
  const measureOverflow = useContext(SceneFitContext);
  const [step, setStep] = useState(0);
  const [handle] = useState(() => delayRender("Fitting the slide to the frame"));
  const [settled, setSettled] = useState(false);
  useLayoutEffect(() => {
    if (settled) return;
    afterLayout(() => {
      const next = nextFitStep(step, lastStep, measureOverflow?.() ?? 0);
      if (next !== step) return setStep(next);
      setSettled(true);
      continueRender(handle);
    });
  }, [step, settled, lastStep, measureOverflow, handle]);
  return step;
};
