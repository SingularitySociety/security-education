import {
  conversationNotesKind,
  type ConversationMessage,
  type ConversationNotesKind,
  type ConversationScene,
} from "@security-education/course";
import { theme } from "../theme.ts";
import { revealFrame } from "../reveal.ts";
import { useFadeUp, usePop } from "./motion.ts";
import { Icon } from "./Icon.tsx";
import type { IconName } from "../iconRules.ts";
import { RedFlagList, redFlagStartFrames } from "./RedFlags.tsx";
import { useLabels } from "../videoLanguage.tsx";

const PHONE_WIDTH_PX = 640;
const PHONE_HEIGHT_PX = 780;

const NOTES_COLORS: Record<ConversationNotesKind, string> = { redFlags: theme.danger, keyPoints: theme.accent };

const bubbleStyle = {
  them: { alignSelf: "flex-start", backgroundColor: "#e5e7eb", color: theme.paperText },
  me: { alignSelf: "flex-end", backgroundColor: "#2563eb", color: "#ffffff" },
} as const;

const MessageBubble = ({ message, startFrame }: { message: ConversationMessage; startFrame: number }) => (
  <div
    style={{
      ...useFadeUp(startFrame),
      ...bubbleStyle[message.from],
      maxWidth: "85%",
      borderRadius: 24,
      padding: "12px 18px",
      fontSize: 25,
      lineHeight: 1.4,
    }}
  >
    {message.text}
  </div>
);

const channelIcon: Record<ConversationScene["channel"], IconName> = {
  phone: "phone",
  chat: "message",
  video: "computer",
};

const ContactAvatar = ({ scene }: { scene: ConversationScene }) => (
  <div
    style={{
      ...usePop(0),
      width: 104,
      height: 104,
      margin: "4px auto 10px",
      borderRadius: 52,
      background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentSoft})`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <Icon name={channelIcon[scene.channel]} size={56} color={theme.onColor} />
  </div>
);

const ContactHeader = ({ scene }: { scene: ConversationScene }) => {
  const labels = useLabels();
  return (
    <div style={{ textAlign: "center", borderBottom: "2px solid #d1d5db", paddingBottom: 12 }}>
      <ContactAvatar scene={scene} />
      <div style={{ fontSize: 24, color: "#6b7280" }}>{labels.channel[scene.channel]}</div>
      <div style={{ fontSize: 30, fontWeight: 800, marginTop: 2 }}>{scene.contactName}</div>
      <div style={{ fontSize: 24, color: "#6b7280", marginTop: 4 }}>{scene.contactDetail}</div>
    </div>
  );
};

type ConversationSceneViewProps = {
  scene: ConversationScene;
  narrationFrames: number;
  // When the speakers talk about the messages from the first line, all of them are shown from the start.
  messagesAtOnce?: boolean;
};

export const ConversationSceneView = ({
  scene,
  narrationFrames,
  messagesAtOnce = false,
}: ConversationSceneViewProps) => {
  const notesKind = conversationNotesKind(scene);
  const redFlags = scene.redFlags.map((label, index) => ({ target: `flag-${index}`, label }));
  const flagStartFrames = redFlagStartFrames(redFlags, narrationFrames);
  return (
    <div style={{ display: "flex", gap: 80, alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          ...useFadeUp(0),
          flex: "none",
          width: PHONE_WIDTH_PX,
          height: PHONE_HEIGHT_PX,
          borderRadius: 64,
          border: `14px solid ${theme.device}`,
          boxShadow: theme.shadow,
          backgroundColor: "#f9fafb",
          color: theme.paperText,
          padding: "28px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 14,
          overflow: "hidden",
        }}
      >
        <ContactHeader scene={scene} />
        {scene.messages.map((message, index) => (
          <MessageBubble
            key={`${index}-${message.text}`}
            message={message}
            startFrame={messagesAtOnce ? 0 : revealFrame(index, scene.messages.length, narrationFrames)}
          />
        ))}
      </div>
      <div style={{ flex: 1, maxWidth: 860 }}>
        <RedFlagList
          redFlags={redFlags}
          startFrames={flagStartFrames}
          notesKind={notesKind}
          color={NOTES_COLORS[notesKind]}
        />
      </div>
    </div>
  );
};
