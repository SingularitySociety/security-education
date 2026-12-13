import type { CSSProperties } from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const RISE_DISTANCE_PX = 40;
const ENTER_BLUR_PX = 8;
const POP_START_SCALE = 0.6;

export const useFadeUp = (startFrame: number): CSSProperties => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame: frame - startFrame, fps, config: { damping: 200 } });
  const blur = interpolate(progress, [0, 1], [ENTER_BLUR_PX, 0]);
  return {
    opacity: progress,
    transform: `translateY(${interpolate(progress, [0, 1], [RISE_DISTANCE_PX, 0])}px)`,
    filter: blur > 0.1 ? `blur(${blur}px)` : "none",
  };
};

/** A springy scale-in, for badges and markers that should catch the eye. */
export const usePop = (startFrame: number): CSSProperties => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame: frame - startFrame, fps, config: { damping: 12, stiffness: 180 } });
  return { opacity: Math.min(1, progress), transform: `scale(${interpolate(progress, [0, 1], [POP_START_SCALE, 1])})` };
};

/** 0 → 1 over the given frames from startFrame, eased; for lines that draw themselves. */
export const useGrow = (startFrame: number, frames: number): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - startFrame, fps, durationInFrames: frames, config: { damping: 200 } });
};

export const useIsShown = (startFrame: number): boolean => useCurrentFrame() >= startFrame;
