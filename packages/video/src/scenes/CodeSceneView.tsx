import type { CodeLine, CodeScene } from "@security-education/course";
import { cardStyle, theme } from "../theme.ts";
import { revealFrame } from "../reveal.ts";
import { useFadeUp, useIsShown } from "./motion.ts";
import { Heading } from "./Heading.tsx";

const CODE_FONT_SIZE_PX = 26;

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

const NoteRow = ({ text, startFrame }: { text: string; startFrame: number }) => (
  <div
    style={{
      ...cardStyle,
      ...useFadeUp(startFrame),
      padding: "22px 28px",
      fontSize: 34,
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
  return (
    <div>
      <Heading text={scene.heading} fontSize={64} marginBottom={40} />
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
            fontSize: CODE_FONT_SIZE_PX,
            lineHeight: 1.5,
            overflow: "hidden",
          }}
        >
          <WindowBar language={scene.language} />
          {scene.lines.map((line, index) => (
            <CodeLineView key={`${index}-${line.text}`} line={line} markFrame={markFrame} />
          ))}
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 28 }}>
          {scene.notes.map((note, index) => (
            <NoteRow
              key={note}
              text={note}
              startFrame={revealFrame(index + 1, scene.notes.length + 1, narrationFrames)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
