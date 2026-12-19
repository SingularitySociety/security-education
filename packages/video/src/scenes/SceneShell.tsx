import { useCallback, useRef, type ReactNode, type RefObject } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { cardStyle, theme, tint } from "../theme.ts";
import { useLabels } from "../videoLanguage.tsx";
import { frameOverflowPx } from "../fitToFrame.ts";
import { SceneFitContext } from "./SceneFit.tsx";

const FADE_FRAMES = 12;
const ENTER_SCALE = 0.97;
const ENTER_BLUR_PX = 10;
const PROGRESS_WIDTH_PX = 360;
const PERCENT = 100;

type SceneShellProps = {
  courseTitle: string;
  sceneIndex: number;
  sceneCount: number;
  frames: number;
  children: ReactNode;
};

const ShieldIcon = () => (
  <svg width={34} height={34} viewBox="0 0 24 24" fill="none">
    <path d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5l-8-3Z" fill={theme.accent} />
    <path d="m8.5 12 2.4 2.4L15.8 9.5" stroke={theme.onColor} strokeWidth={2.2} strokeLinecap="round" />
  </svg>
);

const Header = ({ courseTitle }: { courseTitle: string }) => {
  const labels = useLabels();
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontWeight: 800, color: theme.text }}>
        <ShieldIcon />
        {labels.brand}
      </div>
      <div style={{ ...cardStyle, borderRadius: 999, padding: "10px 26px", color: theme.textMuted, fontWeight: 600 }}>
        {courseTitle}
      </div>
    </div>
  );
};

type ProgressProps = { sceneIndex: number; sceneCount: number; progressRef: RefObject<HTMLDivElement | null> };

const Progress = ({ sceneIndex, sceneCount, progressRef }: ProgressProps) => (
  <div
    ref={progressRef}
    style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 24, color: theme.textMuted }}
  >
    <div style={{ width: PROGRESS_WIDTH_PX, height: 10, borderRadius: 5, backgroundColor: tint(theme.text, 0.08) }}>
      <div
        style={{
          width: `${((sceneIndex + 1) / sceneCount) * PERCENT}%`,
          height: "100%",
          borderRadius: 5,
          background: `linear-gradient(90deg, ${theme.accent}, ${theme.accentSoft})`,
        }}
      />
    </div>
    <span style={{ fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>
      {sceneIndex + 1} / {sceneCount}
    </span>
  </div>
);

const useEntrance = (frames: number) => {
  const frame = useCurrentFrame();
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const opacity = interpolate(frame, [0, FADE_FRAMES, frames - FADE_FRAMES, frames], [0, 1, 1, 0], clamp);
  const scale = interpolate(frame, [0, FADE_FRAMES * 2], [ENTER_SCALE, 1], clamp);
  const blur = interpolate(frame, [0, FADE_FRAMES], [ENTER_BLUR_PX, 0], clamp);
  return { opacity, transform: `scale(${scale})`, filter: blur > 0 ? `blur(${blur}px)` : "none" };
};

// The progress bar is the last thing in the frame, so its layout position says whether the scene fits.
const useMeasureOverflow = (progressRef: RefObject<HTMLDivElement | null>) =>
  useCallback(() => {
    const progress = progressRef.current;
    const frame = progress?.offsetParent;
    if (!progress || !(frame instanceof HTMLElement)) return undefined;
    return frameOverflowPx({
      contentBottomPx: progress.offsetTop + progress.offsetHeight,
      frameHeightPx: frame.clientHeight,
      paddingBottomPx: parseFloat(getComputedStyle(frame).paddingBottom),
    });
  }, [progressRef]);

export const SceneShell = ({ courseTitle, sceneIndex, sceneCount, frames, children }: SceneShellProps) => {
  const progressRef = useRef<HTMLDivElement>(null);
  const measureOverflow = useMeasureOverflow(progressRef);
  return (
    <AbsoluteFill style={{ padding: "52px 96px", gap: 12 }}>
      <Header courseTitle={courseTitle} />
      <div
        style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", ...useEntrance(frames) }}
      >
        <SceneFitContext.Provider value={measureOverflow}>{children}</SceneFitContext.Provider>
      </div>
      <Progress sceneIndex={sceneIndex} sceneCount={sceneCount} progressRef={progressRef} />
    </AbsoluteFill>
  );
};
