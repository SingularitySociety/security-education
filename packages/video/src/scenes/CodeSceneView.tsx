import type { CodeLine, CodeScene } from "@security-education/course";
import { cardStyle, theme } from "../theme.ts";
import { revealFrame } from "../reveal.ts";
import { useFadeUp, useIsShown } from "./motion.ts";
import { Heading } from "./Heading.tsx";
import { useFitStep } from "./SceneFit.tsx";

type CodeLayout = {
  codeFontSize: number;
  noteFontSize: number;
  notePadding: string;
  noteGap: number;
  headingGap: number;
};

const ROOMIEST_CODE_LAYOUT: CodeLayout = {
  codeFontSize: 26,
  noteFontSize: 34,
  notePadding: "22px 28px",
  noteGap: 28,
  headingGap: 40,
};

// A scene steps down to a tighter layout only while it overflows the frame.
const CODE_LAYOUTS: readonly CodeLayout[] = [
  ROOMIEST_CODE_LAYOUT,
  { codeFontSize: 24, noteFontSize: 30, notePadding: "16px 24px", noteGap: 18, headingGap: 28 },
  { codeFontSize: 22, noteFontSize: 27, notePadding: "12px 20px", noteGap: 12, headingGap: 20 },
];

const markStyle = {
  bad: { backgroundColor: "rgba(244, 63, 94, 0.28)", borderLeft: `6px solid ${theme.danger}` },
  good: { backgroundColor: "rgba(34, 197, 94, 0.2)", borderLeft: `6px solid ${theme.safe}` },
} as const;

const CodeLineView = ({ line, markFrame }: { line: CodeLine; markFrame: number }) => {
  const marked = useIsShown(markFrame) && line.mark !== undefined;
  return (
    <div
      style={{
        whiteSpace: "pre",
        padding: "2px 16px",
        borderLeft: "6px solid transparent",
        ...(marked && line.mark ? markStyle[line.mark] : {}),
      }}
    >
      {line.text === "" ? " " : line.text}
    </div>
  );
};

const WINDOW_DOT_COLORS = ["#f87171", "#fbbf24", "#34d399"] as const;

const WindowBar = ({ language }: { language: string }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 22px 16px" }}>
    {WINDOW_DOT_COLORS.map((color) => (
      <div key={color} style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: color }} />
    ))}
    <span style={{ marginLeft: 14, fontSize: 22, color: "#94a3b8" }}>{language}</span>
  </div>
);

const NoteRow = ({ text, startFrame, layout }: { text: string; startFrame: number; layout: CodeLayout }) => (
  <div
    style={{
      ...cardStyle,
      ...useFadeUp(startFrame),
      padding: layout.notePadding,
      fontSize: layout.noteFontSize,
      lineHeight: 1.45,
      display: "flex",
      gap: 16,
    }}
  >
    <span style={{ color: theme.accent, fontWeight: 800 }}>▶</span>
    <span>{text}</span>
  </div>
);

export const CodeSceneView = ({ scene, narrationFrames }: { scene: CodeScene; narrationFrames: number }) => {
  const markFrame = revealFrame(0, scene.notes.length + 1, narrationFrames);
  const layout = CODE_LAYOUTS[useFitStep(CODE_LAYOUTS.length - 1)] ?? ROOMIEST_CODE_LAYOUT;
  return (
    <div>
      <Heading text={scene.heading} fontSize={64} marginBottom={layout.headingGap} />
      <div style={{ display: "flex", gap: 56, alignItems: "flex-start" }}>
        <div
          style={{
            ...useFadeUp(0),
            flex: 2,
            backgroundColor: theme.codeBackground,
            color: theme.codeText,
            borderRadius: theme.radius,
            boxShadow: theme.shadow,
            padding: "20px 0",
            fontFamily: "Menlo, monospace",
            fontSize: layout.codeFontSize,
            lineHeight: 1.5,
            overflow: "hidden",
          }}
        >
          <WindowBar language={scene.language} />
          {scene.lines.map((line, index) => (
            <CodeLineView key={`${index}-${line.text}`} line={line} markFrame={markFrame} />
          ))}
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: layout.noteGap }}>
          {scene.notes.map((note, index) => (
            <NoteRow
              key={note}
              text={note}
              layout={layout}
              startFrame={revealFrame(index + 1, scene.notes.length + 1, narrationFrames)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
