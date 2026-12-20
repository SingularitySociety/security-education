import { AbsoluteFill, Html5Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import type { CSSProperties } from "react";
import { callStatus, senderOf, type Drama, type DramaActor, type DramaManifest } from "../drama.ts";
import { CAPTION_FONT_PX, CAPTION_PADDING_X_PX, DRAMA_COLUMN_FLEX, PAGE_PADDING_X_PX } from "../dramaColumn.ts";
import { dramaSoundCues, SFX_VOLUME, sfxFileName } from "../sfx.ts";
import { cardStyle, theme, tint } from "../theme.ts";
import { useLabels, useLanguage } from "../videoLanguage.tsx";

const STOP_FADE_FRAMES = 6;

type DramaSceneProps = { drama: Drama; manifest: DramaManifest; fps: number };

const toFrame = (seconds: number, fps: number): number => Math.round(seconds * fps);

const spokenAt = (manifest: DramaManifest, seconds: number) =>
  manifest.lines.find((line) => seconds >= line.startSeconds && seconds < line.endSeconds + 0.3);

const narrationAt = (manifest: DramaManifest, seconds: number) =>
  manifest.narration.find((line) => seconds >= line.startSeconds - 0.2 && seconds < line.endSeconds + 0.4);

const callerPillStyle: CSSProperties = {
  padding: "8px 22px",
  borderRadius: 999,
  backgroundColor: tint(theme.warning, 0.14),
  color: theme.warning,
  fontWeight: 800,
};

const callStatusStyle = (arriving: boolean): CSSProperties => ({
  ...cardStyle,
  padding: "10px 26px",
  borderRadius: 40,
  backgroundColor: arriving ? theme.safe : theme.surface,
  color: arriving ? theme.onColor : theme.text,
  fontWeight: 700,
});

const CallBanner = ({ drama, arriving }: { drama: Drama; arriving: boolean }) => {
  const language = useLanguage();
  const labels = useLabels();
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 30 }}>
      <span style={callerPillStyle}>{drama.caption}</span>
      <span style={callStatusStyle(arriving)}>
        {callStatus(drama.channel, arriving, language)} {labels.callerLine(drama.caller.name, drama.caller.detail)}
      </span>
    </div>
  );
};

type ActorPanelProps = { actor: DramaActor; track: string | undefined; speaking: boolean; stopped: boolean };

const actorColor = (actor: DramaActor): string => (actor.side === "left" ? theme.danger : theme.accent);

const actorColumnStyle = ({ speaking, stopped }: ActorPanelProps): CSSProperties => ({
  flex: 1,
  ...DRAMA_COLUMN_FLEX.actorColumn,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 12,
  opacity: speaking || stopped ? 1 : 0.75,
  filter: stopped ? "grayscale(1) brightness(0.85)" : "none",
});

const actorFrameStyle = ({ actor, speaking, stopped }: ActorPanelProps): CSSProperties => ({
  ...DRAMA_COLUMN_FLEX.actorFrame,
  width: "100%",
  display: "flex",
  justifyContent: "center",
  ...cardStyle,
  borderRadius: 36,
  background: `linear-gradient(180deg, ${tint(actorColor(actor), 0.14)} 0%, ${theme.surface} 100%)`,
  outline: speaking && !stopped ? `6px solid ${theme.accent}` : "none",
  overflow: "hidden",
});

const ActorPanel = (props: ActorPanelProps) => (
  <div style={actorColumnStyle(props)}>
    <div style={actorFrameStyle(props)}>
      {props.track ? (
        <OffthreadVideo src={staticFile(props.track)} transparent muted style={{ height: "100%" }} />
      ) : null}
    </div>
    <div style={{ fontSize: 34, fontWeight: 700, color: actorColor(props.actor) }}>{props.actor.label}</div>
  </div>
);

const captionStyle: CSSProperties = {
  ...DRAMA_COLUMN_FLEX.caption,
  minHeight: 130,
  padding: `18px ${CAPTION_PADDING_X_PX}px`,
  ...cardStyle,
  borderRadius: 24,
  fontSize: CAPTION_FONT_PX,
  lineHeight: 1.4,
  textAlign: "center",
};

/** A message reads as a chat bubble from the sender's side, so it is not mistaken for something said aloud. */
const messageStyle: CSSProperties = {
  ...captionStyle,
  textAlign: "left",
  alignSelf: "flex-start",
  borderRadius: "8px 32px 32px 32px",
  backgroundColor: tint(theme.danger, 0.08),
  border: `3px solid ${tint(theme.danger, 0.35)}`,
};

type CaptionLine = { speaker: string; text: string; isMessage: boolean };

const Caption = ({ speaker, text, isMessage }: CaptionLine) => {
  const labels = useLabels();
  return (
    <div style={isMessage ? { ...messageStyle, maxWidth: labels.messageMaxWidth } : captionStyle}>
      {speaker ? (
        <span style={{ color: theme.textMuted, marginRight: 18 }}>
          {isMessage ? labels.messageFrom(speaker) : speaker}
        </span>
      ) : null}
      {isMessage ? <br /> : null}
      {text}
    </div>
  );
};

const stopBoxStyle: CSSProperties = {
  marginTop: -160,
  padding: "28px 80px",
  borderRadius: 28,
  border: `8px solid ${theme.danger}`,
  backgroundColor: theme.surface,
  boxShadow: `0 30px 80px ${tint(theme.danger, 0.35)}`,
  fontSize: 96,
  fontWeight: 900,
  color: theme.danger,
};

const StopOverlay = ({ fromFrame }: { fromFrame: number }) => {
  const frame = useCurrentFrame();
  const labels = useLabels();
  const opacity = interpolate(frame, [fromFrame, fromFrame + STOP_FADE_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ opacity, justifyContent: "center", alignItems: "center", pointerEvents: "none" }}>
      <div style={stopBoxStyle}>{labels.dramaStop}</div>
    </AbsoluteFill>
  );
};

const SoundEffects = ({ drama, manifest, fps }: DramaSceneProps) =>
  dramaSoundCues(drama, manifest).map((cue) => (
    <Sequence
      key={`${cue.effect}-${cue.startSeconds}`}
      from={toFrame(cue.startSeconds, fps)}
      durationInFrames={cue.durationSeconds === undefined ? undefined : Math.max(1, toFrame(cue.durationSeconds, fps))}
      layout="none"
    >
      <Html5Audio src={staticFile(sfxFileName(cue.effect))} volume={SFX_VOLUME[cue.effect]} />
    </Sequence>
  ));

const DramaAudio = ({ drama, manifest, fps }: DramaSceneProps) => (
  <>
    <SoundEffects drama={drama} manifest={manifest} fps={fps} />
    {[...manifest.lines, ...manifest.narration].map((line) => (
      <Sequence key={line.audio} from={toFrame(line.startSeconds, fps)} layout="none">
        <Html5Audio src={staticFile(line.audio)} />
      </Sequence>
    ))}
  </>
);

const currentCaption = (drama: Drama, manifest: DramaManifest, seconds: number): CaptionLine => {
  if (seconds >= manifest.stopSeconds)
    return { speaker: "", text: narrationAt(manifest, seconds)?.text ?? "", isMessage: false };
  const line = spokenAt(manifest, seconds);
  const actor = drama.actors.find((candidate) => candidate.id === line?.speaker);
  const isMessage = drama.channel === "message" && actor !== undefined && actor.id === senderOf(drama)?.id;
  return { speaker: actor?.label ?? "", text: line?.text ?? "", isMessage };
};

const leftFirst = (a: DramaActor, b: DramaActor): number => (a.side === b.side ? 0 : a.side === "left" ? -1 : 1);

const ActorPanels = ({
  drama,
  manifest,
  speaker,
  stopped,
}: DramaSceneProps & { speaker?: string; stopped: boolean }) => (
  <div style={{ ...DRAMA_COLUMN_FLEX.panels, display: "flex", gap: 56 }}>
    {[...drama.actors].sort(leftFirst).map((actor) => (
      <ActorPanel
        key={actor.id}
        actor={actor}
        track={manifest.tracks[actor.id]}
        speaking={speaker === actor.id}
        stopped={stopped}
      />
    ))}
  </div>
);

export const DramaSceneView = ({ drama, manifest, fps }: DramaSceneProps) => {
  const seconds = useCurrentFrame() / fps;
  const stopped = seconds >= manifest.stopSeconds;
  const speaker = stopped ? undefined : spokenAt(manifest, seconds)?.speaker;
  const arriving = seconds < (manifest.lines[0]?.startSeconds ?? 0);
  const caption = currentCaption(drama, manifest, seconds);
  return (
    <AbsoluteFill style={{ padding: `48px ${PAGE_PADDING_X_PX}px`, gap: 28, display: "flex", flexDirection: "column" }}>
      <CallBanner drama={drama} arriving={arriving} />
      <ActorPanels drama={drama} manifest={manifest} fps={fps} speaker={speaker} stopped={stopped} />
      <Caption {...caption} />
      {stopped ? <StopOverlay fromFrame={toFrame(manifest.stopSeconds, fps)} /> : null}
      <DramaAudio drama={drama} manifest={manifest} fps={fps} />
    </AbsoluteFill>
  );
};
