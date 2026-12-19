import type { CSSProperties } from "react";
import type { TitleScene } from "@security-education/course";
import { theme, tint } from "../theme.ts";
import { useFadeUp, useGrow, usePop } from "./motion.ts";
import { useLabels, useLanguage } from "../videoLanguage.tsx";

const SUBTITLE_DELAY_FRAMES = 15;
const BADGE_DELAY_FRAMES = 4;
const LINE_DELAY_FRAMES = 10;
const LINE_GROW_FRAMES = 30;
const LINE_WIDTH_PX = 320;

const badgeStyle: CSSProperties = {
  padding: "12px 32px",
  borderRadius: 999,
  backgroundColor: tint(theme.accent, 0.1),
  color: theme.accent,
  fontSize: 30,
  fontWeight: 800,
  letterSpacing: 4,
  marginBottom: 40,
};

const titleStyle: CSSProperties = {
  fontSize: 124,
  fontWeight: 900,
  letterSpacing: 2,
  backgroundImage: `linear-gradient(100deg, ${theme.text} 30%, ${theme.accent} 75%, ${theme.accentSoft})`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  color: "transparent",
  paddingBottom: 8,
  // Japanese has no spaces, so breaking anywhere can leave a lone character; break between phrases and even out the lines.
  wordBreak: "auto-phrase",
  textWrap: "balance",
};

const lineStyle = (grow: number): CSSProperties => ({
  width: LINE_WIDTH_PX * grow,
  height: 10,
  borderRadius: 5,
  marginTop: 28,
  background: `linear-gradient(90deg, ${theme.accent}, ${theme.accentSoft})`,
});

export const TitleSceneView = ({ scene }: { scene: TitleScene }) => {
  const line = useGrow(LINE_DELAY_FRAMES, LINE_GROW_FRAMES);
  const labels = useLabels();
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
      <div style={{ ...usePop(BADGE_DELAY_FRAMES), ...badgeStyle }}>{labels.titleBadge}</div>
      <div lang={useLanguage()} style={{ ...useFadeUp(0), ...titleStyle }}>
        {scene.title}
      </div>
      <div style={lineStyle(line)} />
      <div style={{ ...useFadeUp(SUBTITLE_DELAY_FRAMES), marginTop: 40, fontSize: 52, color: theme.textMuted }}>
        {scene.subtitle}
      </div>
    </div>
  );
};
