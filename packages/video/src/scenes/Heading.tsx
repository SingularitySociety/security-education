import type { CSSProperties } from "react";
import { theme } from "../theme.ts";
import { useFadeUp, useGrow } from "./motion.ts";

const UNDERLINE_WIDTH_PX = 140;
const UNDERLINE_GROW_FRAMES = 24;
const UNDERLINE_DELAY_FRAMES = 6;

const underlineStyle = (grow: number): CSSProperties => ({
  marginTop: 18,
  width: UNDERLINE_WIDTH_PX * grow,
  height: 8,
  borderRadius: 4,
  background: `linear-gradient(90deg, ${theme.accent}, ${theme.accentSoft})`,
});

type HeadingProps = { text: string; fontSize?: number; marginBottom?: number };

/** A slide heading with a short gradient bar that draws itself underneath. */
export const Heading = ({ text, fontSize = 72, marginBottom = 56 }: HeadingProps) => {
  const grow = useGrow(UNDERLINE_DELAY_FRAMES, UNDERLINE_GROW_FRAMES);
  return (
    <div style={{ ...useFadeUp(0), marginBottom }}>
      <div style={{ fontSize, fontWeight: 800, letterSpacing: 1, color: theme.text, lineHeight: 1.25 }}>{text}</div>
      <div style={underlineStyle(grow)} />
    </div>
  );
};
