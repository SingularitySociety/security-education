import type { EmailScene } from "@security-education/course";
import { cardStyle, theme } from "../theme.ts";
import { useFadeUp } from "./motion.ts";
import { Highlight, RedFlagList, redFlagStartFrames } from "./RedFlags.tsx";
import { useFitStep } from "./SceneFit.tsx";

type EmailLayout = { cardPadding: number; cardGap: number };

const ROOMY_EMAIL_LAYOUT: EmailLayout = { cardPadding: 48, cardGap: 28 };

// A long email steps down to the tighter card only while it overflows the frame.
const EMAIL_LAYOUTS: readonly EmailLayout[] = [ROOMY_EMAIL_LAYOUT, { cardPadding: 32, cardGap: 16 }];

export const EmailSceneView = ({ scene, narrationFrames }: { scene: EmailScene; narrationFrames: number }) => {
  const { email } = scene;
  const startFrames = redFlagStartFrames(scene.redFlags, narrationFrames);
  const layout = EMAIL_LAYOUTS[useFitStep(EMAIL_LAYOUTS.length - 1)] ?? ROOMY_EMAIL_LAYOUT;
  return (
    <div style={{ display: "flex", gap: 72, alignItems: "center" }}>
      <div
        style={{
          ...useFadeUp(0),
          flex: 3,
          ...cardStyle,
          color: theme.paperText,
          padding: layout.cardPadding,
          display: "flex",
          flexDirection: "column",
          gap: layout.cardGap,
          fontSize: 32,
        }}
      >
        <Highlight startFrame={startFrames.get("from")}>
          <div style={{ fontWeight: 700 }}>{email.fromName}</div>
          <div style={{ color: "#6b7280" }}>&lt;{email.fromAddress}&gt;</div>
        </Highlight>
        <Highlight startFrame={startFrames.get("subject")}>
          <div style={{ fontSize: 40, fontWeight: 800 }}>{email.subject}</div>
        </Highlight>
        <Highlight startFrame={startFrames.get("body")}>
          {email.body.map((line) => (
            <p key={line} style={{ margin: "8px 0", lineHeight: 1.5 }}>
              {line}
            </p>
          ))}
        </Highlight>
        {email.linkLabel !== undefined && (
          <Highlight startFrame={startFrames.get("link")}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start" }}>
              <div
                style={{
                  backgroundColor: "#2563eb",
                  color: "white",
                  padding: "16px 36px",
                  borderRadius: 12,
                  fontWeight: 700,
                }}
              >
                {email.linkLabel}
              </div>
              <div style={{ fontSize: 24, color: "#6b7280" }}>{email.linkUrl}</div>
            </div>
          </Highlight>
        )}
      </div>
      <div style={{ flex: 2 }}>
        <RedFlagList redFlags={scene.redFlags} startFrames={startFrames} />
      </div>
    </div>
  );
};
