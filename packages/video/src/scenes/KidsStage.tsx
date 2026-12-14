import type { CSSProperties } from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { KIDS_SPEAKER_NAMES, type DialogueLine, type KidsSpeaker } from "@security-education/course";
import { characterImage, stageMomentAt } from "../kidsStage.ts";
import type { SentenceSpan } from "../subtitles.ts";
import { cardStyle, theme, tint } from "../theme.ts";

const CHARACTER_PX = 300;
const BOUNCE_PX = 14;
const BOUNCE_RATE = 0.45;
const SPEAKING_SCALE = 1.05;
const BUBBLE_FONT_PX = 38;

const SIDES: Record<KidsSpeaker, "left" | "right"> = { marumo: "left", macoro: "right" };

// Both names read against the white bubble at 4.5:1 or more.
const SPEAKER_COLORS: Record<KidsSpeaker, string> = { marumo: "#5b45d6", macoro: "#b45309" };

const SPEAKERS: readonly KidsSpeaker[] = ["marumo", "macoro"];

type CharacterProps = { speaker: KidsSpeaker; src: string; speaking: boolean; frame: number };

const characterStyle = ({ speaker, speaking, frame }: CharacterProps): CSSProperties => {
  const lift = speaking ? Math.abs(Math.sin(frame * BOUNCE_RATE)) * BOUNCE_PX : 0;
  return {
    position: "absolute",
    bottom: 0,
    [SIDES[speaker]]: 24,
    width: CHARACTER_PX,
    height: CHARACTER_PX,
    transform: `translateY(${-lift}px) scale(${speaking ? SPEAKING_SCALE : 1})`,
    transformOrigin: "50% 100%",
    filter: speaking ? "none" : "saturate(0.85)",
  };
};

const Character = (props: CharacterProps) => <Img src={staticFile(props.src)} style={characterStyle(props)} />;

const bubbleStyle = (speaker: KidsSpeaker): CSSProperties => ({
  ...cardStyle,
  position: "absolute",
  bottom: 40,
  left: CHARACTER_PX + 60,
  right: CHARACTER_PX + 60,
  minHeight: 150,
  padding: "20px 36px",
  borderRadius: 32,
  border: `4px solid ${tint(SPEAKER_COLORS[speaker], 0.6)}`,
  backgroundColor: theme.surface,
  fontSize: BUBBLE_FONT_PX,
  lineHeight: 1.4,
  color: theme.text,
});

const Bubble = ({ line }: { line: DialogueLine }) => (
  <div style={bubbleStyle(line.speaker)}>
    <div style={{ fontSize: 28, fontWeight: 800, color: SPEAKER_COLORS[line.speaker] }}>
      {KIDS_SPEAKER_NAMES[line.speaker]}
    </div>
    {line.text}
  </div>
);

type KidsStageProps = { dialogue: readonly DialogueLine[]; spans: readonly SentenceSpan[]; leadInFrames: number };

/** Marumo and Macoro at the bottom corners, the one talking bouncing, with what they say in a bubble between them. */
export const KidsStage = ({ dialogue, spans, leadInFrames }: KidsStageProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const moment = stageMomentAt(dialogue, spans, (frame - leadInFrames) / fps);
  const line = moment.lineIndex === undefined ? undefined : dialogue[moment.lineIndex];
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {SPEAKERS.map((speaker) => (
        <Character
          key={speaker}
          speaker={speaker}
          src={characterImage(speaker, moment.emotions[speaker])}
          speaking={moment.speaking === speaker}
          frame={frame}
        />
      ))}
      {line ? <Bubble line={line} /> : null}
    </AbsoluteFill>
  );
};
