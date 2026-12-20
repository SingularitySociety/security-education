import type { CSSProperties } from "react";
import { DRAMA_GEOMETRY as G } from "../dramaColumn.ts";
import { cardStyle, theme, tint } from "../theme.ts";

export type ActorSide = "left" | "right";
export type ActorPanelState = { side: ActorSide; speaking: boolean; stopped: boolean };

export const actorColor = (side: ActorSide): string => (side === "left" ? theme.danger : theme.accent);

export const pageStyle: CSSProperties = {
  padding: `${G.pagePaddingYPx}px ${G.pagePaddingXPx}px`,
  gap: G.columnGapPx,
  display: "flex",
  flexDirection: "column",
};

// Without minHeight 0 the panels' automatic minimum is the full portrait plus label, so the caption was squeezed instead.
export const panelsStyle: CSSProperties = { flex: 1, minHeight: 0, display: "flex", gap: G.panelsGapPx };

export const actorColumnStyle = ({ speaking, stopped }: ActorPanelState): CSSProperties => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: G.actorLabelGapPx,
  opacity: speaking || stopped ? 1 : 0.75,
  filter: stopped ? "grayscale(1) brightness(0.85)" : "none",
});

export const actorFrameStyle = ({ side, speaking, stopped }: ActorPanelState): CSSProperties => ({
  flex: `0 1 ${G.actorFrameMaxHeightPx}px`,
  minHeight: 0,
  width: "100%",
  display: "flex",
  justifyContent: "center",
  ...cardStyle,
  borderRadius: 36,
  background: `linear-gradient(180deg, ${tint(actorColor(side), 0.14)} 0%, ${theme.surface} 100%)`,
  outline: speaking && !stopped ? `6px solid ${theme.accent}` : "none",
  overflow: "hidden",
});

export const actorLabelStyle = (side: ActorSide): CSSProperties => ({
  fontSize: G.actorLabelFontPx,
  fontWeight: 700,
  color: actorColor(side),
});

// An explicit minHeight replaces flex's "no smaller than the text" floor, so the caption refuses to shrink outright.
export const captionStyle: CSSProperties = {
  flexShrink: 0,
  minHeight: G.captionMinHeightPx,
  padding: `${G.captionPaddingYPx}px ${G.captionPaddingXPx}px`,
  ...cardStyle,
  border: `${G.captionBorderPx}px solid ${tint("#0f172a", 0.06)}`,
  borderRadius: 24,
  fontSize: G.captionFontPx,
  lineHeight: G.captionLineHeight,
  textAlign: "center",
};

/** A message reads as a chat bubble from the sender's side, so it is not mistaken for something said aloud. */
export const messageStyle = (maxWidth: string): CSSProperties => ({
  ...captionStyle,
  maxWidth,
  textAlign: "left",
  alignSelf: "flex-start",
  borderRadius: "8px 32px 32px 32px",
  backgroundColor: tint(theme.danger, 0.08),
  border: `${G.messageBorderPx}px solid ${tint(theme.danger, 0.35)}`,
});
