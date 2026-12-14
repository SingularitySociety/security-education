import type { PasswordRow, PasswordsScene } from "@security-education/course";
import { cardStyle, theme } from "../theme.ts";
import { revealFrame } from "../reveal.ts";
import { useFadeUp, usePop } from "./motion.ts";
import { Heading } from "./Heading.tsx";
import { useLabels } from "../videoLanguage.tsx";

const statusColor = { leaked: theme.danger, reused: theme.warning, guessed: theme.warning } as const;

const PasswordRowView = ({ row, startFrame }: { row: PasswordRow; startFrame: number }) => {
  const labels = useLabels();
  const statusLabel = labels.passwordStatus[row.status];
  return (
    <div
      style={{
        ...cardStyle,
        ...useFadeUp(startFrame),
        display: "flex",
        alignItems: "center",
        gap: 32,
        padding: "28px 36px",
      }}
    >
      <div style={{ width: 360, flex: "none", fontSize: 38, fontWeight: 700 }}>{row.service}</div>
      <div style={{ flex: 1, fontFamily: "Menlo, monospace", fontSize: 44 }}>
        {row.parts.map((part, index) => (
          <span
            key={`${index}-${part.text}`}
            style={part.isPattern ? { color: theme.accent, fontWeight: 800, textDecoration: "underline" } : {}}
          >
            {part.text}
          </span>
        ))}
      </div>
      <div
        style={{
          ...usePop(startFrame),
          flex: "none",
          color: theme.onColor,
          backgroundColor: statusColor[row.status],
          borderRadius: 12,
          padding: "8px 20px",
          fontSize: 30,
          fontWeight: 800,
        }}
      >
        {statusLabel}
      </div>
    </div>
  );
};

export const PasswordsSceneView = ({ scene, narrationFrames }: { scene: PasswordsScene; narrationFrames: number }) => (
  <div>
    <Heading text={scene.heading} fontSize={76} />
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      {scene.rows.map((row, index) => (
        <PasswordRowView
          key={row.service}
          row={row}
          startFrame={revealFrame(index + 1, scene.rows.length + 1, narrationFrames)}
        />
      ))}
    </div>
  </div>
);
