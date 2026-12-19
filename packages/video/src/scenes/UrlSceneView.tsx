import type { UrlPart, UrlScene } from "@security-education/course";
import { cardStyle, theme } from "../theme.ts";
import { urlRowRevealFrame } from "../reveal.ts";
import { useFadeUp, usePop } from "./motion.ts";
import { Heading } from "./Heading.tsx";
import { useLabels, useLanguage } from "../videoLanguage.tsx";
import { useFitStep } from "./SceneFit.tsx";

type UrlRow = UrlScene["urls"][number];

const partStyle = (part: UrlPart, verdictColor: string) => {
  if (!part.isRegisteredDomain) return { color: theme.textMuted };
  const domainStyle = { color: verdictColor, fontWeight: 800, textDecoration: "underline" };
  return part.isLookalike
    ? { ...domainStyle, color: theme.onColor, backgroundColor: theme.danger, borderRadius: 6 }
    : domainStyle;
};

const COMPACT_ROW_THRESHOLD = 3;

type UrlLayout = { rowPadding: string; rowGap: number; headingMargin: number };

const TIGHTEST_URL_LAYOUT: UrlLayout = { rowPadding: "12px 28px", rowGap: 12, headingMargin: 24 };

// A scene starts by its row count and steps down to a tighter layout only while it overflows the frame.
const URL_LAYOUTS: readonly UrlLayout[] = [
  { rowPadding: "28px 36px", rowGap: 32, headingMargin: 56 },
  { rowPadding: "18px 32px", rowGap: 20, headingMargin: 36 },
  TIGHTEST_URL_LAYOUT,
];

const firstUrlLayoutIndex = (rowCount: number): number => (rowCount > COMPACT_ROW_THRESHOLD ? 1 : 0);

const UrlRowView = ({ row, startFrame, padding }: { row: UrlRow; startFrame: number; padding: string }) => {
  const verdictColor = row.verdict === "safe" ? theme.safe : theme.danger;
  const labels = useLabels();
  return (
    <div style={{ ...cardStyle, ...useFadeUp(startFrame), padding }}>
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        <div
          style={{
            ...usePop(startFrame),
            flex: "none",
            color: theme.onColor,
            backgroundColor: verdictColor,
            borderRadius: 12,
            padding: "8px 20px",
            fontSize: 32,
            fontWeight: 800,
          }}
        >
          {labels.urlVerdict[row.verdict]}
        </div>
        <div style={{ fontFamily: "Menlo, monospace", fontSize: 40 }}>
          {row.parts.map((part, index) => (
            <span key={`${index}-${part.text}`} style={partStyle(part, verdictColor)}>
              {part.text}
            </span>
          ))}
        </div>
      </div>
      <div style={{ marginTop: 12, fontSize: 32, color: theme.textMuted }}>{row.note}</div>
    </div>
  );
};

export const UrlSceneView = ({ scene, narrationFrames }: { scene: UrlScene; narrationFrames: number }) => {
  const firstIndex = firstUrlLayoutIndex(scene.urls.length);
  const fitStep = useFitStep(URL_LAYOUTS.length - 1 - firstIndex);
  const layout = URL_LAYOUTS[firstIndex + fitStep] ?? TIGHTEST_URL_LAYOUT;
  const language = useLanguage();
  return (
    <div>
      <Heading text={scene.heading} fontSize={76} marginBottom={layout.headingMargin} />
      <div style={{ display: "flex", flexDirection: "column", gap: layout.rowGap }}>
        {scene.urls.map((row, index) => (
          <UrlRowView
            key={row.parts.map((part) => part.text).join("")}
            row={row}
            padding={layout.rowPadding}
            startFrame={urlRowRevealFrame(language, index, scene.urls.length, narrationFrames)}
          />
        ))}
      </div>
    </div>
  );
};
