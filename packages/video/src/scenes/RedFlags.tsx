import type { ReactNode } from "react";
import type { ConversationNotesKind, RedFlag } from "@security-education/course";
import { useLabels } from "../videoLanguage.tsx";
import { cardStyle, theme, tint } from "../theme.ts";
import { revealFrame } from "../reveal.ts";
import { useFadeUp, useIsShown, usePop } from "./motion.ts";

const HIGHLIGHT_OUTLINE_PX = 6;

export const redFlagStartFrames = <Target extends string>(
  redFlags: readonly RedFlag<Target>[],
  narrationFrames: number,
): Map<Target, number> =>
  new Map(redFlags.map((flag, index) => [flag.target, revealFrame(index, redFlags.length, narrationFrames)]));

export const Highlight = ({ startFrame, children }: { startFrame: number | undefined; children: ReactNode }) => {
  const shown = useIsShown(startFrame ?? Number.POSITIVE_INFINITY);
  return (
    <div
      style={{
        borderRadius: 12,
        outline: shown ? `${HIGHLIGHT_OUTLINE_PX}px solid ${theme.danger}` : "none",
        outlineOffset: 6,
        backgroundColor: shown ? tint(theme.danger, 0.1) : "transparent",
        boxShadow: shown ? `0 0 40px ${tint(theme.danger, 0.35)}` : "none",
      }}
    >
      {children}
    </div>
  );
};

const RedFlagItem = ({
  label,
  number,
  startFrame,
  color,
}: {
  label: string;
  number: number;
  startFrame: number;
  color: string;
}) => (
  <div
    style={{
      ...cardStyle,
      ...useFadeUp(startFrame),
      display: "flex",
      gap: 20,
      alignItems: "center",
      padding: "20px 28px",
      borderLeft: `8px solid ${color}`,
    }}
  >
    <div
      style={{
        ...usePop(startFrame),
        flex: "none",
        color: theme.onColor,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: color,
        fontSize: 32,
        fontWeight: 800,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {number}
    </div>
    <div style={{ fontSize: 36, lineHeight: 1.4, fontWeight: 600 }}>{label}</div>
  </div>
);

export const RedFlagList = <Target extends string>({
  redFlags,
  startFrames,
  notesKind = "redFlags",
  color = theme.danger,
}: {
  redFlags: readonly RedFlag<Target>[];
  startFrames: Map<Target, number>;
  notesKind?: ConversationNotesKind;
  color?: string;
}) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
    <div style={{ fontSize: 48, fontWeight: 800, color, marginBottom: 8 }}>{useLabels().notes[notesKind]}</div>
    {redFlags.map((flag, index) => (
      <RedFlagItem
        key={flag.target}
        label={flag.label}
        number={index + 1}
        startFrame={startFrames.get(flag.target) ?? 0}
        color={color}
      />
    ))}
  </div>
);
