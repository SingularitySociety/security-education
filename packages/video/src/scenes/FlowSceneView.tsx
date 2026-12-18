import type { CSSProperties } from "react";
import type { FlowScene, FlowStep } from "@security-education/course";
import { cardStyle, theme, tint } from "../theme.ts";
import { itemRevealFrame } from "../reveal.ts";
import { breakAtDots } from "../breakAtDots.ts";
import { useFadeUp, useGrow, usePop } from "./motion.ts";
import { Heading } from "./Heading.tsx";
import { IconTile } from "./Icon.tsx";
import { iconForLanguage } from "../iconRules.ts";
import { useLanguage } from "../videoLanguage.tsx";

const CONNECTOR_GROW_FRAMES = 14;
const toneColor = { normal: theme.accent, danger: theme.danger, safe: theme.safe } as const;

const StepNumber = ({ number, color, startFrame }: { number: number; color: string; startFrame: number }) => (
  <div
    style={{
      ...usePop(startFrame),
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: color,
      color: theme.onColor,
      fontSize: 26,
      fontWeight: 800,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    {number}
  </div>
);

const stepCardStyle = (color: string): CSSProperties => ({
  ...cardStyle,
  flex: 1,
  minWidth: 0,
  padding: "36px 24px 32px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  gap: 22,
  background: `linear-gradient(180deg, ${tint(color, 0.08)} 0%, ${theme.surface} 45%)`,
});

/** English labels can hold long web addresses; other languages keep the browser's default wrapping. */
const labelWrapStyle = (language: string): CSSProperties => (language === "en" ? { overflowWrap: "anywhere" } : {});

const StepCard = ({ step, number, startFrame }: { step: FlowStep; number: number; startFrame: number }) => {
  const color = toneColor[step.tone];
  const language = useLanguage();
  return (
    <div style={{ ...stepCardStyle(color), ...useFadeUp(startFrame) }}>
      <StepNumber number={number} color={color} startFrame={startFrame} />
      <IconTile name={iconForLanguage(language, step.label, step.detail)} size={150} color={color} />
      <div style={{ fontSize: 36, fontWeight: 800, color: theme.text, lineHeight: 1.35, ...labelWrapStyle(language) }}>
        {language === "en" ? breakAtDots(step.label) : step.label}
      </div>
    </div>
  );
};

const Connector = ({ startFrame }: { startFrame: number }) => {
  const grow = useGrow(startFrame, CONNECTOR_GROW_FRAMES);
  return (
    <div style={{ flex: "none", width: 36, alignSelf: "center", display: "flex", alignItems: "center" }}>
      <div style={{ width: `${grow * 100}%`, height: 6, borderRadius: 3, backgroundColor: tint(theme.text, 0.18) }} />
    </div>
  );
};

export const FlowSceneView = ({ scene, narrationFrames }: { scene: FlowScene; narrationFrames: number }) => {
  return (
    <div>
      <Heading text={scene.heading} />
      <div style={{ display: "flex", alignItems: "stretch" }}>
        {scene.steps.map((step, index) => {
          const startFrame = itemRevealFrame(scene, index, scene.steps.length, narrationFrames);
          return [
            index > 0 ? <Connector key={`connector-${step.label}`} startFrame={startFrame} /> : null,
            <StepCard key={step.label} step={step} number={index + 1} startFrame={startFrame} />,
          ];
        })}
      </div>
    </div>
  );
};
