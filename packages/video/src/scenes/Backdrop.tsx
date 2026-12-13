import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { theme, tint } from "../theme.ts";

const DRIFT_PERIOD_FRAMES = 600;
const DRIFT_DISTANCE_PX = 60;
const GRID_SPACING_PX = 36;

type Blob = { color: string; size: number; left: number; top: number; phase: number };

const BLOBS: readonly Blob[] = [
  { color: theme.accent, size: 900, left: -260, top: -360, phase: 0 },
  { color: theme.accentSoft, size: 760, left: 1340, top: 520, phase: 0.33 },
  { color: "#06b6d4", size: 560, left: 1180, top: -260, phase: 0.66 },
];

const drift = (frame: number, phase: number): number =>
  Math.sin((frame / DRIFT_PERIOD_FRAMES + phase) * 2 * Math.PI) * DRIFT_DISTANCE_PX;

const BlobView = ({ blob }: { blob: Blob }) => {
  const frame = useCurrentFrame();
  const offset = drift(frame, blob.phase);
  return (
    <div
      style={{
        position: "absolute",
        left: blob.left + offset,
        top: blob.top - offset / 2,
        width: blob.size,
        height: blob.size,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${tint(blob.color, 0.22)} 0%, ${tint(blob.color, 0)} 68%)`,
      }}
    />
  );
};

/** A bright, slowly moving background: soft colour glows over a faint dot grid. */
export const Backdrop = () => {
  const frame = useCurrentFrame();
  const gridShift = interpolate(frame % DRIFT_PERIOD_FRAMES, [0, DRIFT_PERIOD_FRAMES], [0, GRID_SPACING_PX]);
  return (
    <AbsoluteFill style={{ backgroundColor: theme.background, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${tint(theme.text, 0.07)} 1.5px, transparent 1.5px)`,
          backgroundSize: `${GRID_SPACING_PX}px ${GRID_SPACING_PX}px`,
          backgroundPosition: `${gridShift}px ${gridShift}px`,
        }}
      />
      {BLOBS.map((blob) => (
        <BlobView key={blob.color} blob={blob} />
      ))}
    </AbsoluteFill>
  );
};
