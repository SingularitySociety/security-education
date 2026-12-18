import type { PointsScene } from "@security-education/course";
import { cardStyle, theme } from "../theme.ts";
import { itemRevealFrame } from "../reveal.ts";
import { useFadeUp, usePop } from "./motion.ts";
import { Heading } from "./Heading.tsx";
import { IconTile } from "./Icon.tsx";
import { iconForLanguage } from "../iconRules.ts";
import { useLanguage } from "../videoLanguage.tsx";

const NumberBadge = ({ number, startFrame }: { number: number; startFrame: number }) => (
  <div
    style={{
      ...usePop(startFrame),
      flex: "none",
      width: 52,
      height: 52,
      borderRadius: 26,
      background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentSoft})`,
      color: theme.onColor,
      fontSize: 28,
      fontWeight: 800,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    {number}
  </div>
);

const COMPACT_POINT_COUNT = 4;

const layoutFor = (pointCount: number) =>
  pointCount >= COMPACT_POINT_COUNT
    ? { padding: "18px 36px", gap: 18, fontSize: 40, iconSize: 80, headingSize: 64, headingGap: 36 }
    : { padding: "28px 40px", gap: 28, fontSize: 46, iconSize: 96, headingSize: 76, headingGap: 56 };

type PointLayout = ReturnType<typeof layoutFor>;

const PointRow = ({
  text,
  startFrame,
  number,
  layout,
}: {
  text: string;
  startFrame: number;
  number: number;
  layout: PointLayout;
}) => {
  const language = useLanguage();
  return (
    <div
      style={{
        ...cardStyle,
        ...useFadeUp(startFrame),
        display: "flex",
        alignItems: "center",
        gap: 36,
        padding: layout.padding,
      }}
    >
      <NumberBadge number={number} startFrame={startFrame} />
      <IconTile name={iconForLanguage(language, text)} size={layout.iconSize} />
      <div style={{ fontSize: layout.fontSize, lineHeight: 1.35, fontWeight: 600 }}>{text}</div>
    </div>
  );
};

export const PointsSceneView = ({ scene, narrationFrames }: { scene: PointsScene; narrationFrames: number }) => {
  const layout = layoutFor(scene.points.length);
  const language = useLanguage();
  return (
    <div>
      <Heading text={scene.heading} fontSize={layout.headingSize} marginBottom={layout.headingGap} />
      <div style={{ display: "flex", flexDirection: "column", gap: layout.gap }}>
        {scene.points.map((point, index) => (
          <PointRow
            key={point}
            text={point}
            number={index + 1}
            layout={layout}
            startFrame={itemRevealFrame(language, scene.id, index, scene.points.length, narrationFrames)}
          />
        ))}
      </div>
    </div>
  );
};
